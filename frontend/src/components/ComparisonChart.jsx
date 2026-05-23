import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { ALGORITHM_COLORS, ALGORITHM_KEYS, darkChartOptions } from "../charts/chartConfig";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

/**
 * ComparisonChart — Grouped bar charts comparing all algorithms.
 */
export default function ComparisonChart({ simulationData }) {
  if (!simulationData) return null;

  const charts = [
    { key: "avg_wt", label: "Average Waiting Time", unit: "ms" },
    { key: "avg_tat", label: "Average Turnaround Time", unit: "ms" },
    { key: "avg_rt", label: "Average Response Time", unit: "ms" },
    { key: "throughput", label: "Throughput", unit: "p/unit" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up">
      {charts.map((chart) => {
        const data = {
          labels: ALGORITHM_KEYS.map((k) => ALGORITHM_COLORS[k].label),
          datasets: [
            {
              label: chart.label,
              data: ALGORITHM_KEYS.map((k) => simulationData[k]?.metrics?.[chart.key] ?? 0),
              backgroundColor: ALGORITHM_KEYS.map((k) => ALGORITHM_COLORS[k].bg),
              borderColor: ALGORITHM_KEYS.map((k) => ALGORITHM_COLORS[k].border),
              borderWidth: 2,
              borderRadius: 8,
              borderSkipped: false,
            },
          ],
        };

        const options = {
          ...darkChartOptions,
          plugins: {
            ...darkChartOptions.plugins,
            legend: { display: false },
            title: {
              display: true,
              text: chart.label,
              color: "#e2e8f0",
              font: {
                family: "Inter, sans-serif",
                size: 14,
                weight: 600,
              },
              padding: { bottom: 16 },
            },
            tooltip: {
              ...darkChartOptions.plugins.tooltip,
              callbacks: {
                label: (ctx) => `${ctx.parsed.y} ${chart.unit}`,
              },
            },
          },
          scales: {
            ...darkChartOptions.scales,
            y: {
              ...darkChartOptions.scales.y,
              beginAtZero: true,
            },
          },
        };

        return (
          <div key={chart.key} className="glass rounded-2xl p-5 gradient-border">
            <div className="h-64">
              <Bar data={data} options={options} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
