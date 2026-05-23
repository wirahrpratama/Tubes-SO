/**
 * Chart.js configuration and shared color scheme for all charts.
 */

export const ALGORITHM_COLORS = {
  fcfs: {
    bg: "rgba(59, 130, 246, 0.8)",
    border: "rgba(59, 130, 246, 1)",
    light: "rgba(59, 130, 246, 0.15)",
    label: "FCFS",
  },
  sjf: {
    bg: "rgba(16, 185, 129, 0.8)",
    border: "rgba(16, 185, 129, 1)",
    light: "rgba(16, 185, 129, 0.15)",
    label: "SJF",
  },
  round_robin: {
    bg: "rgba(245, 158, 11, 0.8)",
    border: "rgba(245, 158, 11, 1)",
    light: "rgba(245, 158, 11, 0.15)",
    label: "Round Robin",
  },
  priority: {
    bg: "rgba(139, 92, 246, 0.8)",
    border: "rgba(139, 92, 246, 1)",
    light: "rgba(139, 92, 246, 0.15)",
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
        color: "#cbd5e1",
        font: {
          family: "Inter, sans-serif",
          size: 12,
          weight: 500,
        },
        padding: 16,
        usePointStyle: true,
        pointStyleWidth: 10,
      },
    },
    tooltip: {
      backgroundColor: "rgba(15, 23, 42, 0.95)",
      titleColor: "#f1f5f9",
      bodyColor: "#cbd5e1",
      borderColor: "rgba(99, 102, 241, 0.3)",
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
      titleFont: {
        family: "Inter, sans-serif",
        size: 13,
        weight: 600,
      },
      bodyFont: {
        family: "Inter, sans-serif",
        size: 12,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#94a3b8",
        font: {
          family: "Inter, sans-serif",
          size: 11,
        },
      },
      grid: {
        color: "rgba(51, 65, 85, 0.4)",
      },
    },
    y: {
      ticks: {
        color: "#94a3b8",
        font: {
          family: "Inter, sans-serif",
          size: 11,
        },
      },
      grid: {
        color: "rgba(51, 65, 85, 0.4)",
      },
    },
  },
};
