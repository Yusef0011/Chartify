
import { chartSpecSchema } from "../schemas/chart.schema";
import { ChartSpec } from "../types/chart-spec";

export function validateChart(data: unknown): data is ChartSpec {
  return chartSpecSchema.safeParse(data).success;
}

export function getChartValidationErrors(data: unknown): string[] {
  const result = chartSpecSchema.safeParse(data);

  if (result.success) {
    return [];
  }

  return result.error.issues.map((issue) => {
    const path = issue.path.join(".");
    return path ? `${path}: ${issue.message}` : issue.message;
  });
}
