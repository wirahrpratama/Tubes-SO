"""
Shared metrics computation for all scheduling algorithms.
"""


def compute_metrics(results):
    """
    Compute average waiting time, turnaround time, response time,
    and throughput from a list of process results.

    Args:
        results: list of dicts, each with keys:
            id, arrival, burst, start, finish, waiting, turnaround, response

    Returns:
        dict with avg_wt, avg_tat, avg_rt, throughput
    """
    n = len(results)
    if n == 0:
        return {
            "avg_wt": 0,
            "avg_tat": 0,
            "avg_rt": 0,
            "throughput": 0,
        }

    total_wt = sum(r["waiting"] for r in results)
    total_tat = sum(r["turnaround"] for r in results)
    total_rt = sum(r["response"] for r in results)

    # Throughput = number of processes / total elapsed time
    max_finish = max(r["finish"] for r in results)
    min_arrival = min(r["arrival"] for r in results)
    elapsed = max_finish - min_arrival

    return {
        "avg_wt": round(total_wt / n, 2),
        "avg_tat": round(total_tat / n, 2),
        "avg_rt": round(total_rt / n, 2),
        "throughput": round(n / elapsed, 4) if elapsed > 0 else 0,
    }
