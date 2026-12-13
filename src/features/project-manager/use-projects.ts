
import { useCallback, useEffect, useState } from "react";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  ProjectRecord,
} from "../../services";

export function useProjects() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const result = await getProjects();
      setProjects(result);
    } catch {
      setError("Failed to load projects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshProjects();
  }, [refreshProjects]);

  const addProject = async (name: string, data: string) => {
    const project = await createProject(name, data);
    setProjects((current) => [project, ...current]);
    return project;
  };

  const editProject = async (
    id: string,
    updates: { name?: string; data?: string }
  ) => {
    const project = await updateProject(id, updates);

    setProjects((current) =>
      current.map((item) => item.id === id ? project : item)
    );

    return project;
  };

  const removeProject = async (id: string) => {
    await deleteProject(id);

    setProjects((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  return {
    projects,
    loading,
    error,
    refreshProjects,
    addProject,
    editProject,
    removeProject,
  };
}
