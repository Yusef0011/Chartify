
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
  
    const data = {
      labels,
      datasets: [
        {
          label: chart.title,
          data: values,
          backgroundColor: isCircular
            ? [
                "#5685FF",
                "#F59E0B",
                "#10B981",
                "#EC4899",
                "#8B5CF6",
                "#06B6D4",
                "#F97316",
                "#84CC16",
              ]
            : chart.backgroundColor,
          borderColor: isCircular
            ? "#151b26"
            : chart.borderColor,
          borderWidth: isCircular ? 2 : 2,
          borderRadius: chart.type === "bar" ? 5 : 0,
          fill: chart.type === "area",
          tension: 0.4,
          pointRadius: chart.type === "line" || chart.type === "area" ? 4 : 0,
        },
      ],
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: isCircular,
          position: "bottom" as const,
          labels: {
            color: "#aab5c7",
            padding: 18,
            usePointStyle: true,
          },
        },
        tooltip: {
          enabled: true,
        },
      },
      scales: isCircular
        ? {}
        : {
            x: {
              ticks: { color: "#8995a8" },
              grid: { display: false },
              border: { display: false },
            },
            y: {
              ticks: { color: "#8995a8" },
              grid: { color: "#273142" },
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
  