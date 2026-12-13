
import { ChartSpec } from "../types/chart-spec";
import { chartSpecSchema } from "../schemas/chart.schema";
import { ChartifyError } from "../types/errors";

export function generateChartSpec(input: unknown): ChartSpec {
  const result = chartSpecSchema.safeParse(input);

  if (!result.success) {
    throw new ChartifyError(
      "GENERATION_ERROR",
      "Unable to generate chart from invalid data.",
      result.error.issues
    );
  }

  return result.data;
}
