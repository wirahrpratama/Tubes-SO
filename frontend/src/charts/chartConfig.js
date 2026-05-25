/**
 * Chart.js configuration and shared color scheme for all charts.
 */

export const ALGORITHM_COLORS = {
  fcfs: {
    bg: "rgba(79, 70, 229, 0.85)",
    border: "rgba(79, 70, 229, 1)",
    light: "rgba(79, 70, 229, 0.1)",
    label: "FCFS",
  },
  sjf: {
    bg: "rgba(13, 148, 136, 0.85)",
    border: "rgba(13, 148, 136, 1)",
    light: "rgba(13, 148, 136, 0.1)",
    label: "SJF",
  },
  round_robin: {
    bg: "rgba(217, 119, 6, 0.85)",
    border: "rgba(217, 119, 6, 1)",
    light: "rgba(217, 119, 6, 0.1)",
    label: "Round Robin",
  },
  priority: {
    bg: "rgba(124, 58, 237, 0.85)",
    border: "rgba(124, 58, 237, 1)",
    light: "rgba(124, 58, 237, 0.1)",
    label: "Priority",
  },
};

export const ALGORITHM_KEYS = ["fcfs", "sjf", "round_robin", "priority"];

/**
 * Shared Chart.js default options for the dark-themed dashboard.
 */
export const darkChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: "#475569",
        font: {
          family: "Inter, sans-serif",
          size: 11,
          weight: 600,
        },
        padding: 16,
        usePointStyle: true,
        pointStyleWidth: 8,
      },
    },
    tooltip: {
      backgroundColor: "#ffffff",
      titleColor: "#1e293b",
      bodyColor: "#475569",
      borderColor: "#e2e8f0",
      borderWidth: 1,
      padding: 12,
      cornerRadius: 6,
      titleFont: {
        family: "Inter, sans-serif",
        size: 12,
        weight: 600,
      },
      bodyFont: {
        family: "Inter, sans-serif",
        size: 11,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#64748b",
        font: {
          family: "Inter, sans-serif",
          size: 10,
        },
      },
      grid: {
        color: "rgba(0, 0, 0, 0.05)",
      },
    },
    y: {
      ticks: {
        color: "#64748b",
        font: {
          family: "Inter, sans-serif",
          size: 10,
        },
      },
      grid: {
        color: "rgba(0, 0, 0, 0.05)",
      },
    },
  },
};
