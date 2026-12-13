
import { ChartifyProject } from "../../core/types/project";
import { ChartifyError } from "../../core/types/errors";
import { StorageAdapter } from "./storage.types";
import { StorageMode } from "./storage-config";

export class StorageManager {
  constructor(
    private local: StorageAdapter,
    private cloud?: StorageAdapter,
    private mode: StorageMode = "local"
  ) {
    if (mode !== "local" && !cloud) {
      throw new ChartifyError(
        "STORAGE_ERROR",
        "Cloud storage adapter is required."
      );
    }
  }

  async saveProject(project: ChartifyProject): Promise<void> {
    if (this.mode === "local") {
      return this.local.saveProject(project);
    }

    if (this.mode === "cloud") {
      return this.cloud!.saveProject(project);
    }

    await Promise.all([
      this.local.saveProject(project),
      this.cloud!.saveProject(project),
    ]);
  }

  async getProject(id: string): Promise<ChartifyProject | null> {
    if (this.mode === "local") {
      return this.local.getProject(id);
    }

    if (this.mode === "cloud") {
      return this.cloud!.getProject(id);
    }

    const [localProject, cloudProject] = await Promise.all([
      this.local.getProject(id),
      this.cloud!.getProject(id),
    ]);

    if (!localProject) return cloudProject;
    if (!cloudProject) return localProject;

    return new Date(cloudProject.updatedAt).getTime() >
      new Date(localProject.updatedAt).getTime()
      ? cloudProject
      : localProject;
  }

  async getAllProjects(): Promise<ChartifyProject[]> {
    if (this.mode === "local") {
      return this.local.getAllProjects();
    }

    if (this.mode === "cloud") {
      return this.cloud!.getAllProjects();
    }

    const [localProjects, cloudProjects] = await Promise.all([
      this.local.getAllProjects(),
      this.cloud!.getAllProjects(),
    ]);

    const projects = new Map<string, ChartifyProject>();

    for (const project of [...localProjects, ...cloudProjects]) {
      const existing = projects.get(project.id);

      if (
        !existing ||
        new Date(project.updatedAt).getTime() >
          new Date(existing.updatedAt).getTime()
      ) {
        projects.set(project.id, project);
      }
    }

    return Array.from(projects.values());
  }

  async deleteProject(id: string): Promise<void> {
    if (this.mode === "local") {
      return this.local.deleteProject(id);
    }

    if (this.mode === "cloud") {
      return this.cloud!.deleteProject(id);
    }

    await Promise.all([
      this.local.deleteProject(id),
      this.cloud!.deleteProject(id),
    ]);
  }
}
