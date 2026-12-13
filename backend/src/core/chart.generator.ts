
import { ChartSpec, ChartType } from "./chart.types";
import { validateChart } from "./chart.validator";
import { ProcessedData } from "./data.processor";

interface GenerateChartOptions {
  title: string;
  type: ChartType;
  labels: string[];
  data: number[];
  seriesLabel?: string;
  color?: string;
}

interface GenerateFromDataOptions {
  title: string;
  type: ChartType;
  processedData: ProcessedData;
}

export function generateChart(
  options: GenerateChartOptions
): ChartSpec {
  return generateChartFromData({
    title: options.title,
    type: options.type,
    processedData: {
      labels: options.labels,
      series: [
        {
          id: "series-1",
          label: options.seriesLabel || "Series 1",
          data: options.data,
          color: options.color || "#F97316",
        },
      ],
    },
  });
}

export function generateChartFromData(
  options: GenerateFromDataOptions
): ChartSpec {
  const chart: ChartSpec = {
    version: 1,
    id: `chart-${Date.now()}`,
    title: options.title,
    type: options.type,
    labels: options.processedData.labels,
    series: options.processedData.series,
    appearance: {
      backgroundColor: "#111827",
      borderColor: options.processedData.series[0]?.color || "#F97316",
    },
  };

  if (!validateChart(chart)) {
    throw new Error("Unable to generate a valid chart.");
  }

  return chart;
}
