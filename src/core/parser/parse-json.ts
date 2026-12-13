
import { ChartSpec } from "../types/chart-spec";
import { chartSpecSchema } from "../schemas/chart.schema";
import { ChartifyError } from "../types/errors";

export function parseChartJSON(input: string): ChartSpec {
  let parsedData: unknown;

  try {
    parsedData = JSON.parse(input);
  } catch (error) {
    throw new ChartifyError(
      "PARSING_ERROR",
      "Invalid JSON format.",
      error
    );
  }

  const result = chartSpecSchema.safeParse(parsedData);

  if (!result.success) {
    throw new ChartifyError(
      "INVALID_CHART",
      "Invalid ChartSpec structure.",
      result.error.issues
    );
  }

  return result.data;
}
