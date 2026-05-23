"""
Priority Scheduling (Non-Preemptive) CPU Scheduling Algorithm.
Among arrived processes, the one with the lowest priority number
(= highest priority) is selected first.
"""

from .metrics import compute_metrics


def run_priority(processes):
    """
    Run Priority Non-Preemptive scheduling on a list of processes.

    Args:
        processes: list of dicts with keys: id, arrival, burst, priority

    Returns:
        dict with keys: results, metrics, gantt
    """
    procs = [p.copy() for p in processes]
    n = len(procs)
    completed = [False] * n
    results = []
    gantt = []
    current_time = 0
    done = 0

    while done < n:
        # Find all arrived, uncompleted processes
        available = []
        for i, p in enumerate(procs):
            if not completed[i] and p["arrival"] <= current_time:
                available.append((i, p))

        if not available:
            # CPU idle — jump to the next arriving process
            next_arrival = min(
                p["arrival"] for i, p in enumerate(procs) if not completed[i]
            )
            gantt.append({
                "process": "Idle",
                "start": current_time,
                "end": next_arrival,
            })
            current_time = next_arrival
            continue

        # Pick process with lowest priority number; ties broken by arrival, then ID
        available.sort(key=lambda x: (x[1]["priority"], x[1]["arrival"], x[1]["id"]))
        idx, proc = available[0]

        start_time = current_time
        finish_time = start_time + proc["burst"]
        waiting = start_time - proc["arrival"]
        turnaround = finish_time - proc["arrival"]
        response = start_time - proc["arrival"]

        results.append({
            "id": proc["id"],
            "arrival": proc["arrival"],
            "burst": proc["burst"],
            "start": start_time,
            "finish": finish_time,
            "waiting": waiting,
            "turnaround": turnaround,
            "response": response,
        })

        gantt.append({
            "process": proc["id"],
            "start": start_time,
            "end": finish_time,
        })

        current_time = finish_time
        completed[idx] = True
        done += 1

    return {
        "results": results,
        "metrics": compute_metrics(results),
        "gantt": gantt,
    }
