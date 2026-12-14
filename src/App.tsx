import {
  NotificationProvider,
  useNotification,
} from "./components/Notifications/NotificationContext";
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


const chartTemplates: {
  name: string;
  description: string;
  type: ChartConfig["type"];
  data: { label: string; value: number }[];
}[] = [
  {
    name: "Monthly Sales",
    description: "Track monthly sales performance.",
    type: "bar",
    data: [
      { label: "January", value: 1200 },
      { label: "February", value: 1800 },
      { label: "March", value: 1500 },
      { label: "April", value: 2400 },
      { label: "May", value: 2100 },
    ],
  },
  {
    name: "Finance Overview",
    description: "Compare income and expenses.",
    type: "doughnut",
    data: [
      { label: "Income", value: 8500 },
      { label: "Expenses", value: 4200 },
      { label: "Savings", value: 2800 },
    ],
  },
  {
    name: "Website Analytics",
    description: "Monitor website traffic.",
    type: "line",
    data: [
      { label: "Monday", value: 320 },
      { label: "Tuesday", value: 450 },
      { label: "Wednesday", value: 390 },
      { label: "Thursday", value: 620 },
      { label: "Friday", value: 750 },
    ],
  },
  {
    name: "Performance Report",
    description: "Review monthly performance.",
    type: "area",
    data: [
      { label: "January", value: 65 },
      { label: "February", value: 78 },
      { label: "March", value: 72 },
      { label: "April", value: 91 },
      { label: "May", value: 86 },
    ],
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

function AppContent() {
  const [undoTimer, setUndoTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const { notify, confirmAction, promptInput } = useNotification();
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

    const chartValues = activeChart?.data.map((item) => item.value) ?? [];

const totalValue = chartValues.reduce((sum, value) => sum + value, 0);

const averageValue =
  chartValues.length > 0 ? totalValue / chartValues.length : 0;

const highestValue =
  chartValues.length > 0 ? Math.max(...chartValues) : 0;

const lowestValue =
  chartValues.length > 0 ? Math.min(...chartValues) : 0;

const highestItem =
  activeChart?.data.reduce(
    (highest, item) => item.value > highest.value ? item : highest,
    activeChart.data[0]
  );
  const lowestItem =
  activeChart && activeChart.data.length > 0
    ? activeChart.data.reduce((lowest, item) =>
        item.value < lowest.value ? item : lowest
      )
    : undefined;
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


const createFromTemplate = (template: (typeof chartTemplates)[number]) => {
  const newChart: ChartConfig = {
    id: crypto.randomUUID(),
    title: template.name,
    type: template.type,
    data: template.data.map((item) => ({ ...item })),
    backgroundColor: "#5685FF",
    borderColor: "#A855F7",
  };

  setCharts((prev) => [...prev, newChart]);
  setActiveId(newChart.id);
  setSelectionMode(false);
  setSelectedIds([]);
};



const deleteChart = async (id: string) => {
  const confirmed = await confirmAction({
    title: "Delete Chart?",
    message: "You can restore this chart within 5 seconds.",
    confirmText: "Delete Chart",
    cancelText: "Keep Chart",
    danger: true,
  });

  if (!confirmed) return;

  const chartToDelete = charts.find((chart) => chart.id === id);
  if (!chartToDelete) return;
  if (undoTimer) {
    clearTimeout(undoTimer);
  }
  


  const timer = setTimeout(() => {
    setUndoTimer(null);
  }, 5000);
  
  setUndoTimer(timer);


  const remaining = charts.filter((chart) => chart.id !== id);

  setCharts(remaining);

  if (activeId === id) {
    setActiveId(remaining[0]?.id || "");
  }

  setSelectedIds((prev) => prev.filter((item) => item !== id));

  notify(
    "success",
    "Chart Deleted",
    `"${chartToDelete.title}" was deleted.`,
    {
      label: "UNDO",
      onClick: () => undoDeleteChart(chartToDelete),
    }
  );
};


const undoDeleteChart = (chart: ChartConfig) => {
  if (undoTimer) {
    clearTimeout(undoTimer);
  }

  setCharts((prev) => {
    if (prev.some((item) => item.id === chart.id)) {
      return prev;
    }

    return [...prev, chart];
  });

  setActiveId(chart.id);
  setUndoTimer(null);

  notify(
    "success",
    "Chart Restored",
    `"${chart.title}" was successfully restored.`
  );
};

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const deleteSelectedCharts = async () => {
    if (selectedIds.length === 0) return;
  
    const confirmed = await confirmAction({
      title: "Delete Selected Charts?",
      message: `You are about to delete ${selectedIds.length} charts. This action cannot be undone.`,
      confirmText: "Delete All Selected",
      cancelText: "Cancel",
      danger: true,
    });
  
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
  
    notify("success", "Charts Deleted", "Selected charts were removed successfully.");
  };

  const resetCurrentChart = async () => {
    if (!activeChart) return;
  
    const confirmed = await confirmAction({
      title: "Reset Current Chart?",
      message: "All data in the current chart will be replaced with default data.",
      confirmText: "Reset Chart",
      cancelText: "Cancel",
      danger: true,
    });
  
    if (!confirmed) return;
  
    updateChart({
      ...activeChart,
      data: [...defaultData],
    });
  
    notify("success", "Chart Reset", "Current chart data has been restored.");
  };

  const resetAllCharts = async () => {
    if (charts.length === 0) return;
  
    const confirmed = await confirmAction({
      title: "Reset All Charts?",
      message: "All chart data across your workspace will be replaced with default data.",
      confirmText: "Reset Everything",
      cancelText: "Cancel",
      danger: true,
    });
  
    if (!confirmed) return;
  
    setCharts((prev) =>
      prev.map((chart) => ({
        ...chart,
        data: [...defaultData],
      }))
    );
  
    notify("success", "Workspace Reset", "All chart data has been restored.");
  };
  const saveProject = async () => {
    if (charts.length === 0) {
      setProjectStatus("Create at least one chart before saving.");
      return;
    }

    let projectName = selectedProject?.name;

if (!selectedProject) {
  const enteredName = await promptInput({
    title: "Create New Project",
    message: "Choose a name for your Chartify project.",
    placeholder: "My awesome project",
    confirmText: "Create Project",
    cancelText: "Cancel",
  });

  if (!enteredName) return;

  projectName = enteredName;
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

  const loadProject = async () => {
    if (!selectedProject) {
      notify("warning", "No Project Selected", "Please select a project first.");
      return;
    }
  
    const confirmed = await confirmAction({
      title: "Load Project?",
      message: `Loading "${selectedProject.name}" will replace your current charts.`,
      confirmText: "Load Project",
      cancelText: "Cancel",
      danger: false,
    });
  
    if (!confirmed) return;
  
    try {
      const parsed: unknown = JSON.parse(selectedProject.data);
  
      if (!isValidCharts(parsed)) {
        notify("error", "Invalid Project", "This project contains invalid chart data.");
        return;
      }
  
      setCharts(parsed);
      setActiveId(parsed[0].id);
      setSelectedIds([]);
      setSelectionMode(false);
      setProjectStatus("Project loaded successfully!");
  
      notify("success", "Project Loaded", `"${selectedProject.name}" is now active.`);
    } catch {
      setProjectStatus("Unable to read this project.");
      notify("error", "Load Failed", "Unable to read this project.");
    }
  };

  const deleteProject = async () => {
    if (!selectedProject) {
      notify("warning", "No Project Selected", "Please select a project first.");
      return;
    }
  
    const confirmed = await confirmAction({
      title: "Delete Project?",
      message: `Are you sure you want to permanently delete "${selectedProject.name}"?`,
      confirmText: "Delete Project",
      cancelText: "Keep Project",
      danger: true,
    });
  
    if (!confirmed) return;
  
    try {
      await removeProject(selectedProject.id);
      setSelectedProjectId("");
      setProjectStatus("Project deleted successfully!");
      notify("success", "Project Deleted", "Your project was successfully removed.");
    } catch {
      setProjectStatus("Unable to delete project.");
      notify("error", "Delete Failed", "Unable to delete this project.");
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
        notify(
          "error",
          "Invalid JSON File",
          "The selected file is not a valid Chartify JSON file."
        );
        return;
      }

      if (parsed.length === 0) {
        notify(
          "warning",
          "Empty File",
          "This JSON file doesn't contain any charts."
        );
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

      notify(
        "success",
        "Charts Imported",
        `${imported.length} charts imported successfully.`
      );
    } catch {
      notify(
        "error",
        "Import Failed",
        "Unable to read the selected JSON file."
      );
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



<section className="quick-insights">
  <div className="insights-heading">
    <div>
      <span className="insights-eyebrow">ANALYTICS OVERVIEW</span>
      <h2>Quick Insights</h2>
      <p>A quick look at your current chart data.</p>
    </div>

    <span className="insights-live">LIVE DATA</span>
  </div>

  <div className="insights-grid">
    <div className="insight-card insight-total">
      <span className="insight-label">Total Value</span>
      <strong>{totalValue.toLocaleString()}</strong>
      <small>Sum of all data values</small>
    </div>

    <div className="insight-card insight-average">
      <span className="insight-label">Average</span>
      <strong>{averageValue.toFixed(2)}</strong>
      <small>Average data value</small>
    </div>

    <div className="insight-card insight-highest">
      <span className="insight-label">Highest Value</span>
      <strong>{highestItem ? highestValue.toLocaleString() : "-"}</strong>
      <small>{highestItem?.label || "No data available"}</small>
    </div>

    <div className="insight-card insight-lowest">
      <span className="insight-label">Lowest Value</span>
      <strong>{lowestItem ? lowestValue.toLocaleString() : "-"}</strong>
      <small>{lowestItem?.label || "No data available"}</small>
    </div>
  </div>
</section>
          
<section className="template-gallery">
  <div className="template-heading">
    <div>
      <span className="template-eyebrow">START FASTER</span>
      <h2>Chart Templates</h2>
      <p>Choose a template and create a chart instantly.</p>
    </div>
  </div>

  <div className="template-grid">
    {chartTemplates.map((template, index) => (
      <div className="template-card" key={template.name}>
        <div className={`template-icon template-icon-${index}`}>
          {["▥", "◉", "⌁", "◈"][index]}
        </div>

        <div className="template-card-content">
          <h3>{template.name}</h3>
          <p>{template.description}</p>
          <span>{template.type.toUpperCase()} CHART</span>
        </div>

        <button
          className="template-create-button"
          onClick={() => createFromTemplate(template)}
        >
          Use Template <span>→</span>
        </button>
      </div>
    ))}
  </div>
</section>


        </section>

        <footer className="footer">
          <span>Chartify © 2026</span>
          <span>Data Visualization Studio</span>
        </footer>
      </main>
    </div>
  );
}

function App() {
  return (
    <NotificationProvider>
      <AppContent />
    </NotificationProvider>
  );
}

export default App;