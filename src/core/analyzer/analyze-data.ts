
import { ChartifyError } from "../types/errors";

export interface DataAnalysis {
  count: number;
  sum: number;
  average: number;
  minimum: number;
  maximum: number;
}

export function analyzeData(data: number[]): DataAnalysis {
  if (
    data.length === 0 ||
    data.some((value) => !Number.isFinite(value))
  ) {
    throw new ChartifyError(
      "INVALID_DATA",
      "Data must contain valid finite numbers."
    );
  }

  const sum = data.reduce((total, value) => total + value, 0);

  return {
    count: data.length,
    sum,
    average: sum / data.length,
    minimum: Math.min(...data),
    maximum: Math.max(...data),
  };
}
