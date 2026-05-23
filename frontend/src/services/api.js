import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

/**
 * Run the CPU scheduling simulation.
 *
 * @param {Array} processes - List of process objects { id, arrival, burst, priority }
 * @param {number} quantum  - Time quantum for Round Robin
 * @returns {Promise<Object>} - Simulation results for all 4 algorithms
 */
export async function simulate(processes, quantum) {
  const response = await api.post("/simulate", { processes, quantum });
  return response.data;
}

export default api;
