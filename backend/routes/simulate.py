"""
Simulation route — POST /simulate
Validates input, runs all 4 scheduling algorithms, returns combined results.
"""

from flask import Blueprint, request, jsonify
from scheduler import run_fcfs, run_sjf, run_round_robin, run_priority

simulate_bp = Blueprint("simulate", __name__)


def validate_processes(data):
    """
    Validate the incoming request payload.

    Returns:
        (processes, quantum, error_message)
        error_message is None if valid.
    """
    if not data:
        return None, None, "Request body is required."

    processes = data.get("processes")
    quantum = data.get("quantum", 1)

    if not processes or not isinstance(processes, list) or len(processes) == 0:
        return None, None, "At least one process is required."

    if not isinstance(quantum, (int, float)) or quantum <= 0:
        return None, None, "Quantum must be a positive number."

    quantum = int(quantum)

    seen_ids = set()
    for i, proc in enumerate(processes):
        pid = proc.get("id")
        arrival = proc.get("arrival")
        burst = proc.get("burst")
        priority = proc.get("priority")

        if not pid or not isinstance(pid, str):
            return None, None, f"Process {i + 1}: 'id' must be a non-empty string."

        if pid in seen_ids:
            return None, None, f"Duplicate process ID: {pid}."
        seen_ids.add(pid)

        if arrival is None or not isinstance(arrival, (int, float)) or arrival < 0:
            return None, None, f"Process {pid}: 'arrival' must be a non-negative number."

        if burst is None or not isinstance(burst, (int, float)) or burst <= 0:
            return None, None, f"Process {pid}: 'burst' must be a positive number."

        if priority is None or not isinstance(priority, (int, float)) or priority < 0:
            return None, None, f"Process {pid}: 'priority' must be a non-negative number."

    # Normalize to ints
    normalized = []
    for proc in processes:
        normalized.append({
            "id": proc["id"],
            "arrival": int(proc["arrival"]),
            "burst": int(proc["burst"]),
            "priority": int(proc["priority"]),
        })

    return normalized, quantum, None


@simulate_bp.route("/simulate", methods=["POST"])
def simulate():
    """Handle POST /simulate — run all scheduling algorithms."""
    try:
        data = request.get_json(force=True)
    except Exception:
        return jsonify({"error": "Invalid JSON in request body."}), 400

    processes, quantum, error = validate_processes(data)
    if error:
        return jsonify({"error": error}), 400

    try:
        fcfs_result = run_fcfs(processes)
        sjf_result = run_sjf(processes)
        rr_result = run_round_robin(processes, quantum)
        priority_result = run_priority(processes)

        return jsonify({
            "fcfs": fcfs_result,
            "sjf": sjf_result,
            "round_robin": rr_result,
            "priority": priority_result,
        }), 200

    except Exception as e:
        return jsonify({"error": f"Simulation error: {str(e)}"}), 500
