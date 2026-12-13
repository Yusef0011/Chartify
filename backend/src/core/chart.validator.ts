
import {
    ChartSpec,
    ChartType,
  } from "./chart.types";
  
  const supportedTypes: ChartType[] = [
    "line",
    "bar",
    "pie",
    "doughnut",
    "area",
    "scatter",
    "radar",
    "bubble",
    "histogram",
    "mixed",
  ];
  
  export function validateChart(value: unknown): value is ChartSpec {
    if (!value || typeof value !== "object") return false;
  
    const chart = value as ChartSpec;
  
    if (
      chart.version !== 1 ||
      typeof chart.id !== "string" ||
      !chart.id.trim() ||
      typeof chart.title !== "string" ||
      !chart.title.trim() ||
      !supportedTypes.includes(chart.type) ||
      !Array.isArray(chart.labels) ||
      !chart.labels.every((item) => typeof item === "string") ||
      !Array.isArray(chart.series) ||
      chart.series.length === 0 ||
      !chart.appearance ||
      typeof chart.appearance.backgroundColor !== "string" ||
      typeof chart.appearance.borderColor !== "string"
    ) {
      return false;
    }
  
    if (
      new Set(chart.series.map((series) => series.id)).size !==
      chart.series.length
    ) {
      return false;
    }
  
    if (
      ["pie", "doughnut"].includes(chart.type) &&
      chart.series.length !== 1
    ) {
      return false;
    }
  
    return chart.series.every(
      (series) =>
        typeof series.id === "string" &&
        series.id.trim().length > 0 &&
        typeof series.label === "string" &&
        series.label.trim().length > 0 &&
        typeof series.color === "string" &&
        series.color.trim().length > 0 &&
        Array.isArray(series.data) &&
        series.data.length === chart.labels.length &&
        series.data.every(
          (item) => typeof item === "number" && Number.isFinite(item)
        )
    );
  }
  