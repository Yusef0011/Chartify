
import { chartifyProjectSchema } from "../../../core/schemas/project.schema";
import { ChartifyProject } from "../../../core/types/project";
import { ChartifyError } from "../../../core/types/errors";

export function importProjectFromJSON(input: string): ChartifyProject {
  let parsed: unknown;

  try {
    parsed = JSON.parse(input);
  } catch (error) {
    throw new ChartifyError(
      "PARSING_ERROR",
      "Invalid project JSON.",
      error
    );
  }

  const result = chartifyProjectSchema.safeParse(parsed);

  if (!result.success) {
    throw new ChartifyError(
      "INVALID_CHART",
      "Invalid Chartify project structure.",
      result.error.issues
    );
  }

  return result.data;
}
