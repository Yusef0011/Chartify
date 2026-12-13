
import { ChartifyProject } from "../../../core/types/project";

export function exportProjectToJSON(project: ChartifyProject): string {
  return JSON.stringify(project, null, 2);
}
