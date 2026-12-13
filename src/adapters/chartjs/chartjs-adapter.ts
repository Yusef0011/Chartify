
import {
    ChartJSAdapterConfig,
    ChartJSAdapterInput,
    SupportedChartType,
  } from "./chartjs-types";
  
  import { ChartifyError } from "../../core/types/errors";
  
  const supportedTypes: SupportedChartType[] = [
    "line",
    "bar",
    "pie",
    "doughnut",
    "radar",
  ];
  
  export function adaptChartToChartJS(
    chart: ChartJSAdapterInput
  ): ChartJSAdapterConfig {
    let type: SupportedChartType;
  
    if (chart.type === "area") {
      type = "line";
    } else if (chart.type === "histogram") {
      type = "bar";
    } else if (
      supportedTypes.includes(chart.type as SupportedChartType)
    ) {
      type = chart.type as SupportedChartType;
    } else {
      throw new ChartifyError(
        "UNSUPPORTED_CHART_TYPE",
        `Chart type "${chart.type}" is not supported by this adapter yet.`
      );
    }
  
    return {
      type,
      data: {
        labels: chart.labels,
        datasets: chart.series.map((series) => ({
          label: series.label,
          data: series.data,
          backgroundColor: series.color,
          borderColor: series.color,
          borderWidth: 2,
          ...(chart.type === "area" ? { fill: true } : {}),
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: chart.title.length > 0,
            text: chart.title,
          },
        },
      },
    };
  }
  