
import { ChartifyProject } from "../../core/types/project";

export interface StorageAdapter {
  saveProject(project: ChartifyProject): Promise<void>;

  getProject(id: string): Promise<ChartifyProject | null>;

  getAllProjects(): Promise<ChartifyProject[]>;

  deleteProject(id: string): Promise<void>;
}
