
export interface ProjectRecord {
    id: string;
    name: string;
    data: string;
    createdAt: string;
    updatedAt: string;
    userId: string | null;
  }
  
  const API_URL =
    process.env.REACT_APP_API_URL || "http://localhost:5000";
  
  export async function getProjects(): Promise<ProjectRecord[]> {
    const response = await fetch(`${API_URL}/api/projects`);
  
    if (!response.ok) {
      throw new Error("Failed to fetch projects.");
    }
  
    return response.json();
  }
  
  export async function createProject(
    name: string,
    data: string
  ): Promise<ProjectRecord> {
    const response = await fetch(`${API_URL}/api/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, data }),
    });
  
    if (!response.ok) {
      throw new Error("Failed to create project.");
    }
  
    return response.json();
  }
  
  export async function updateProject(
    id: string,
    updates: { name?: string; data?: string }
  ): Promise<ProjectRecord> {
    const response = await fetch(`${API_URL}/api/projects/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
  
    if (!response.ok) {
      throw new Error("Failed to update project.");
    }
  
    return response.json();
  }
  
  export async function deleteProject(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/api/projects/${id}`, {
      method: "DELETE",
    });
  
    if (!response.ok) {
      throw new Error("Failed to delete project.");
    }
  }
  