"""
First Come First Served (FCFS) CPU Scheduling Algorithm.
Non-preemptive. Processes are executed in order of arrival time.
"""

from .metrics import compute_metrics


def run_fcfs(processes):
    """
    Run FCFS scheduling on a list of processes.

    Args:
        processes: list of dicts with keys: id, arrival, burst, priority

    Returns:
        dict with keys: results, metrics, gantt
    """
    # Sort by arrival time, break ties by process ID
    procs = sorted(processes, key=lambda p: (p["arrival"], p["id"]))

    results = []
    gantt = []
    current_time = 0

    for proc in procs:
        arrival = proc["arrival"]
        burst = proc["burst"]

        # CPU is idle until this process arrives
        if current_time < arrival:
            gantt.append({
                "process": "Idle",
                "start": current_time,
                "end": arrival,
            })
            current_time = arrival

        start_time = current_time
        finish_time = start_time + burst
        waiting = start_time - arrival
        turnaround = finish_time - arrival
        response = start_time - arrival

        results.append({
            "id": proc["id"],
            "arrival": arrival,
            "burst": burst,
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

    return {
        "results": results,
        "metrics": compute_metrics(results),
        "gantt": gantt,
    }
