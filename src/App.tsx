
import { useEffect, useRef, useState } from "react";
import { ChartConfig } from "./types/chart";
import ChartPreview from "./components/ChartPreview/ChartPreview";
import ChartEditor from "./components/ChartEditor/ChartEditor";
import { useProjects } from "./features/project-manager/use-projects";
import "./styles/global.scss";

const defaultData = [
  { label: "January", value: 120 },
  { label: "February", value: 180 },
  { label: "March", value: 150 },
  { label: "April", value: 240 },
];

const initialCharts: ChartConfig[] = [
  {
    id: "chart-1",
    title: "Monthly Statistics",
    type: "line",
    data: defaultData,
    backgroundColor: "#5685FF",
    borderColor: "#5685FF",
  },
];

const isValidCharts = (value: unknown): value is ChartConfig[] => {
  if (!Array.isArray(value) || value.length === 0) return false;

  return value.every(
    (chart) =>
      chart &&
      typeof chart.id === "string" &&
      typeof chart.title === "string" &&
      ["line", "bar", "pie", "doughnut", "area"].includes(chart.type) &&
      typeof chart.backgroundColor === "string" &&
      typeof chart.borderColor === "string" &&
      Array.isArray(chart.data) &&
      chart.data.every(
        (item: unknown) =>
          item !== null &&
          typeof item === "object" &&
          typeof (item as { label?: unknown }).label === "string" &&
          typeof (item as { value?: unknown }).value === "number" &&
          Number.isFinite((item as { value: number }).value)
      )
  );
};

function App() {
  const [charts, setCharts] = useState<ChartConfig[]>(() => {
    try {
      const saved = localStorage.getItem("chartify-data");
      const parsed: unknown = saved ? JSON.parse(saved) : null;
      return isValidCharts(parsed) ? parsed : initialCharts;
    } catch {
      return initialCharts;
    }
  });

  const [activeId, setActiveId] = useState(
    () => localStorage.getItem("chartify-active") || "chart-1"
  );

  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [projectStatus, setProjectStatus] = useState("");
  const [savingProject, setSavingProject] = useState(false);

  const {
    projects,
    loading: projectsLoading,
    error: projectsError,
    addProject,
    editProject,
    removeProject,
  } = useProjects();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeChart =
    charts.find((chart) => chart.id === activeId) || charts[0];

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

  useEffect(() => {
    localStorage.setItem("chartify-data", JSON.stringify(charts));
  }, [charts]);

  useEffect(() => {
    if (activeChart) {
      localStorage.setItem("chartify-active", activeChart.id);
    } else {
      localStorage.removeItem("chartify-active");
    }
  }, [activeChart]);

  const updateChart = (updatedChart: ChartConfig) => {
    setCharts((prev) =>
      prev.map((chart) =>
        chart.id === updatedChart.id ? updatedChart : chart
      )
    );
  };

  const addChart = () => {
    const newChart: ChartConfig = {
      id: crypto.randomUUID(),
      title: `New Chart ${charts.length + 1}`,
      type: "bar",
      data: [...defaultData],
      backgroundColor: "#5685FF",
      borderColor: "#5685FF",
    };

    setCharts((prev) => [...prev, newChart]);
    setActiveId(newChart.id);
    setSelectionMode(false);
    setSelectedIds([]);
  };

  const deleteChart = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this chart?")) {
      return;
    }

    const remaining = charts.filter((chart) => chart.id !== id);

    setCharts(remaining);

    if (activeId === id) {
      setActiveId(remaining[0]?.id || "");
    }

    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const deleteSelectedCharts = () => {
    if (selectedIds.length === 0) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${selectedIds.length} selected chart(s)?`
    );

    if (!confirmed) return;

    const remaining = charts.filter(
      (chart) => !selectedIds.includes(chart.id)
    );

    setCharts(remaining);

    if (selectedIds.includes(activeId)) {
      setActiveId(remaining[0]?.id || "");
    }

    setSelectedIds([]);
    setSelectionMode(false);
  };

  const resetCurrentChart = () => {
    if (!activeChart) return;

    if (!window.confirm("Reset the data of the current chart?")) return;

    updateChart({
      ...activeChart,
      data: [...defaultData],
    });
  };

  const resetAllCharts = () => {
    if (charts.length === 0) return;

    if (!window.confirm("Reset the data of all charts?")) return;

    setCharts((prev) =>
      prev.map((chart) => ({
        ...chart,
        data: [...defaultData],
      }))
    );
  };

  const saveProject = async () => {
    if (charts.length === 0) {
      setProjectStatus("Create at least one chart before saving.");
      return;
    }

    let projectName = selectedProject?.name;

    if (!selectedProject) {
      const enteredName = window.prompt("Enter a name for your project:");

      if (!enteredName?.trim()) return;

      projectName = enteredName.trim();
    }

    try {
      setSavingProject(true);
      setProjectStatus("");

      const data = JSON.stringify(charts);

      if (selectedProject) {
        await editProject(selectedProject.id, {
          name: projectName,
          data,
        });

        setProjectStatus("Project updated successfully!");
      } else {
        const project = await addProject(projectName!, data);

        setSelectedProjectId(project.id);
        setProjectStatus("Project saved successfully!");
      }
    } catch {
      setProjectStatus("Unable to save project. Check your API connection.");
    } finally {
      setSavingProject(false);
    }
  };

  const loadProject = () => {
    if (!selectedProject) {
      setProjectStatus("Select a project first.");
      return;
    }

    if (
      !window.confirm(
        `Load "${selectedProject.name}"? Current charts will be replaced.`
      )
    ) {
      return;
    }

    try {
      const parsed: unknown = JSON.parse(selectedProject.data);

      if (!isValidCharts(parsed)) {
        setProjectStatus("This project contains invalid chart data.");
        return;
      }

      setCharts(parsed);
      setActiveId(parsed[0].id);
      setSelectedIds([]);
      setSelectionMode(false);
      setProjectStatus("Project loaded successfully!");
    } catch {
      setProjectStatus("Unable to read this project.");
    }
  };

  const deleteProject = async () => {
    if (!selectedProject) {
      setProjectStatus("Select a project first.");
      return;
    }

    if (
      !window.confirm(
        `Permanently delete project "${selectedProject.name}"?`
      )
    ) {
      return;
    }

    try {
      await removeProject(selectedProject.id);
      setSelectedProjectId("");
      setProjectStatus("Project deleted successfully!");
    } catch {
      setProjectStatus("Unable to delete project.");
    }
  };

  const exportCharts = () => {
    const blob = new Blob(
      [JSON.stringify(charts, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "chartify-data.json";
    link.click();

    URL.revokeObjectURL(url);
  };

  const importCharts = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(reader.result as string);

        if (!isValidCharts(parsed)) {
          alert("Invalid Chartify JSON file!");
          return;
        }

        const imported = parsed.map((chart) => ({
          ...chart,
          id: crypto.randomUUID(),
        }));

        setCharts(imported);
        setActiveId(imported[0].id);
        setSelectedIds([]);
        setSelectionMode(false);

        alert("Charts imported successfully!");
      } catch {
        alert("Unable to read JSON file!");
      } finally {
        event.target.value = "";
      }
    };

    reader.readAsText(file);
  };

  return (
    <div className="app-layout">
      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Dashboard</span>
            <h1>Dashboard</h1>
          </div>

          <div className="topbar-actions">
            <button
              className="btn btn-secondary"
              onClick={() => fileInputRef.current?.click()}
            >
              Import JSON
            </button>

            <button className="btn btn-primary" onClick={exportCharts}>
              Export JSON <span>↓</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              hidden
              onChange={importCharts}
            />
          </div>
        </header>

        <section className="dashboard-content">
          <div className="welcome-section">
            <div>
              <h2>Your charts</h2>
              <p>Manage and visualize your data in one place.</p>
            </div>

            <button className="btn btn-primary" onClick={addChart}>
              + Create Chart
            </button>
          </div>

          <section className="project-manager-panel">
            <div className="panel-heading">
              <div>
                <span className="panel-eyebrow">CLOUD WORKSPACE</span>
                <h3>Project Manager</h3>
              </div>
            </div>

            <div className="topbar-actions">
              <select
                value={selectedProjectId}
                onChange={(event) => {
                  setSelectedProjectId(event.target.value);
                  setProjectStatus("");
                }}
                disabled={projectsLoading}
              >
                <option value="">
                  {projectsLoading
                    ? "Loading projects..."
                    : "Select a project"}
                </option>

                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>

              <button
                className="btn btn-primary"
                onClick={saveProject}
                disabled={savingProject || charts.length === 0}
              >
                {savingProject ? "Saving..." : "Save Project"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={loadProject}
                disabled={!selectedProject}
              >
                Load Project
              </button>

              <button
                className="btn btn-danger"
                onClick={deleteProject}
                disabled={!selectedProject}
              >
                Delete Project
              </button>
            </div>

            {projectStatus && (
              <p className="selection-hint">{projectStatus}</p>
            )}

            {projectsError && (
              <p className="selection-hint">
                Could not connect to the project service.
              </p>
            )}
          </section>

          <div className="stats-grid">
            <div className="stat-card">
              <span>Total Charts</span>
              <strong>{charts.length}</strong>
              <small>Saved in your workspace</small>
            </div>

            <div className="stat-card">
              <span>Total Data Points</span>
              <strong>
                {charts.reduce((sum, chart) => sum + chart.data.length, 0)}
              </strong>
              <small>Across all charts</small>
            </div>

            <div className="stat-card">
              <span>Active Chart</span>
              <strong className="active-stat">
                {activeChart?.type || "-"}
              </strong>
              <small>Current visualization type</small>
            </div>
          </div>

          <div className="chart-management">
            <div className="chart-management-actions">
              <button
                className="btn btn-secondary"
                onClick={resetCurrentChart}
                disabled={!activeChart}
              >
                Reset Current
              </button>

              <button
                className="btn btn-secondary"
                onClick={resetAllCharts}
                disabled={charts.length === 0}
              >
                Reset All
              </button>

              {!selectionMode ? (
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectionMode(true)}
                  disabled={charts.length === 0}
                >
                  Select Charts
                </button>
              ) : (
                <>
                  <button
                    className="btn btn-danger"
                    onClick={deleteSelectedCharts}
                    disabled={selectedIds.length === 0}
                  >
                    Delete Selected ({selectedIds.length})
                  </button>

                  <button
                    className="btn btn-secondary"
                    onClick={() => {
                      setSelectionMode(false);
                      setSelectedIds([]);
                    }}
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>

            {selectionMode && (
              <p className="selection-hint">
                Select the charts you want to delete.
              </p>
            )}
          </div>

          <div className="chart-tabs">
            {charts.map((chart) => (
              <div
                key={chart.id}
                className={activeId === chart.id ? "tab active" : "tab"}
              >
                {selectionMode && (
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(chart.id)}
                    onChange={() => toggleSelection(chart.id)}
                    aria-label={`Select ${chart.title}`}
                  />
                )}

                <button onClick={() => setActiveId(chart.id)}>
                  {chart.title}
                </button>

                {!selectionMode && charts.length > 1 && (
                  <button
                    className="tab-delete"
                    onClick={() => deleteChart(chart.id)}
                    aria-label={`Delete ${chart.title}`}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>

          {activeChart ? (
            <section className="workspace">
              <div className="preview-panel">
                <div className="panel-heading">
                  <div>
                    <span className="panel-eyebrow">VISUALIZATION</span>
                    <h3>{activeChart.title}</h3>
                  </div>

                  <span className="chart-type-badge">
                    {activeChart.type.toUpperCase()}
                  </span>
                </div>

                <ChartPreview chart={activeChart} />
              </div>

              <div className="editor-panel">
                <ChartEditor
                  chart={activeChart}
                  onChange={updateChart}
                />
              </div>
            </section>
          ) : (
            <div className="empty-state">
              <h3>No charts available</h3>
              <p>Create a new chart to get started.</p>
              <button className="btn btn-primary" onClick={addChart}>
                + Create Chart
              </button>
            </div>
          )}
        </section>

        <footer className="footer">
          <span>Chartify © 2026</span>
          <span>Data Visualization Studio</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
