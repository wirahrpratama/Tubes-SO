"""
Round Robin CPU Scheduling Algorithm.
Preemptive with a fixed time quantum.

BUG FIX: The original `while queue:` loop fails if no process has arrived
at t=0. This implementation uses `while done < n` with proper idle handling
so the scheduler continues even when the ready queue is temporarily empty.
"""

from collections import deque
from .metrics import compute_metrics


def run_round_robin(processes, quantum):
    """
    Run Round Robin scheduling on a list of processes.

    Args:
        processes: list of dicts with keys: id, arrival, burst, priority
        quantum: time quantum (must be > 0)

    Returns:
        dict with keys: results, metrics, gantt
    """
    # Sort processes by arrival time, then by ID for deterministic order
    procs = sorted(processes, key=lambda p: (p["arrival"], p["id"]))
    n = len(procs)

    remaining = {p["id"]: p["burst"] for p in procs}
    arrival_map = {p["id"]: p["arrival"] for p in procs}
    burst_map = {p["id"]: p["burst"] for p in procs}

    first_response = {}  # Track first time each process gets CPU
    finish_times = {}
    gantt = []

    queue = deque()
    current_time = 0
    done = 0
    arrived_set = set()  # Track which processes have been added to queue
    proc_idx = 0  # Pointer into sorted procs list

    # Add all processes arriving at time 0
    while proc_idx < n and procs[proc_idx]["arrival"] <= current_time:
        pid = procs[proc_idx]["id"]
        queue.append(pid)
        arrived_set.add(pid)
        proc_idx += 1

    while done < n:
        if not queue:
            # No process in queue — CPU is idle
            # Jump to the next arriving process
            if proc_idx < n:
                next_arrival = procs[proc_idx]["arrival"]
                gantt.append({
                    "process": "Idle",
                    "start": current_time,
                    "end": next_arrival,
                })
                current_time = next_arrival

                # Add all processes arriving at this time
                while proc_idx < n and procs[proc_idx]["arrival"] <= current_time:
                    pid = procs[proc_idx]["id"]
                    if pid not in arrived_set:
                        queue.append(pid)
                        arrived_set.add(pid)
                    proc_idx += 1
            continue

        pid = queue.popleft()

        # Record first response time
        if pid not in first_response:
            first_response[pid] = current_time

        # Execute for min(quantum, remaining burst)
        exec_time = min(quantum, remaining[pid])
        gantt.append({
            "process": pid,
            "start": current_time,
            "end": current_time + exec_time,
        })

        current_time += exec_time
        remaining[pid] -= exec_time

        # Add newly arrived processes to the queue BEFORE re-adding current process
        while proc_idx < n and procs[proc_idx]["arrival"] <= current_time:
            new_pid = procs[proc_idx]["id"]
            if new_pid not in arrived_set:
                queue.append(new_pid)
                arrived_set.add(new_pid)
            proc_idx += 1

        if remaining[pid] > 0:
            # Process not finished, re-add to queue
            queue.append(pid)
        else:
            # Process completed
            finish_times[pid] = current_time
            done += 1

    # Build results
    results = []
    for proc in procs:
        pid = proc["id"]
        arrival = arrival_map[pid]
        burst = burst_map[pid]
        finish = finish_times[pid]
        waiting = finish - arrival - burst
        turnaround = finish - arrival
        response = first_response[pid] - arrival

        results.append({
            "id": pid,
            "arrival": arrival,
            "burst": burst,
            "start": first_response[pid],
            "finish": finish,
            "waiting": waiting,
            "turnaround": turnaround,
            "response": response,
        })

    return {
        "results": results,
        "metrics": compute_metrics(results),
        "gantt": gantt,
    }
