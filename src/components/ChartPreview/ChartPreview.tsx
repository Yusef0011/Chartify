
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line, Bar, Pie, Doughnut } from "react-chartjs-2";
import { ChartConfig } from "../../types/chart";
import "./ChartPreview.scss";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

interface ChartPreviewProps {
  chart: ChartConfig;
}

function ChartPreview({ chart }: ChartPreviewProps) {
  const labels = chart.data.map((item) => item.label);
  const values = chart.data.map((item) => item.value);

  const isCircular = ["pie", "doughnut"].includes(chart.type);

  const palette = [
    "#A855F7",
    "#EC4899",
    "#38BDF8",
    "#22D3EE",
    "#F472B6",
    "#818CF8",
    "#C084FC",
    "#60A5FA",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: chart.title,
        data: values,
        backgroundColor: isCircular
          ? palette
          : chart.type === "bar"
            ? values.map((_, index) => palette[index % palette.length])
            : chart.backgroundColor,
        borderColor: isCircular
          ? "#14111f"
          : chart.type === "bar"
            ? palette
            : chart.borderColor,
        borderWidth: isCircular ? 3 : 2,
        borderRadius: chart.type === "bar" ? 8 : 0,
        fill: chart.type === "area",
        tension: 0.4,
        pointRadius:
          chart.type === "line" || chart.type === "area" ? 5 : 0,
        pointHoverRadius: 8,
        pointBackgroundColor: "#A855F7",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        hoverOffset: isCircular ? 12 : 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1200,
      easing: "easeOutQuart" as const,
    },
    plugins: {
      legend: {
        display: isCircular,
        position: "bottom" as const,
        labels: {
          color: "#d8c9ed",
          padding: 18,
          usePointStyle: true,
        },
      },
      tooltip: {
        enabled: true,
        backgroundColor: "#211a30",
        titleColor: "#ffffff",
        bodyColor: "#e9d5ff",
        borderColor: "rgba(168, 85, 247, 0.5)",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 10,
        displayColors: true,
      },
    },
    scales: isCircular
      ? {}
      : {
          x: {
            ticks: { color: "#b8a9d0" },
            grid: { display: false },
            border: { display: false },
          },
          y: {
            ticks: { color: "#b8a9d0" },
            grid: { color: "rgba(190, 150, 255, 0.12)" },
            border: { display: false },
            beginAtZero: true,
          },
        },
  };

  const exportPNG = () => {
    const canvas = document.querySelector(
      ".chart-preview canvas"
    ) as HTMLCanvasElement | null;

    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `${chart.title}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="chart-preview-wrapper">
      <button className="export-button" onClick={exportPNG}>
        ↓ Export PNG
      </button>

      <div className="chart-preview">
        {chart.type === "line" || chart.type === "area" ? (
          <Line data={data} options={options} />
        ) : chart.type === "bar" ? (
          <Bar data={data} options={options} />
        ) : chart.type === "pie" ? (
          <Pie data={data} options={options} />
        ) : (
          <Doughnut data={data} options={options} />
        )}
      </div>
    </div>
  );
}

export default ChartPreview;
