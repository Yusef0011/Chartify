
import { ChartConfig, ChartType } from "../../types/chart";
import "./ChartEditor.scss";

interface ChartEditorProps {
  chart: ChartConfig;
  onChange: (chart: ChartConfig) => void;
}

function ChartEditor({ chart, onChange }: ChartEditorProps) {
  const updateData = (
    index: number,
    field: "label" | "value",
    value: string
  ) => {
    const newData = [...chart.data];

    newData[index] = {
      ...newData[index],
      [field]: field === "value" ? Number(value) : value,
    };

    onChange({ ...chart, data: newData });
  };

  const addData = () => {
    onChange({
      ...chart,
      data: [...chart.data, { label: "New Item", value: 0 }],
    });
  };

  const removeData = (index: number) => {
    onChange({
      ...chart,
      data: chart.data.filter((_, i) => i !== index),
    });
  };

  const validationErrors: string[] = [];

  if (!chart.title.trim()) {
    validationErrors.push("Chart title is empty.");
  }

  if (chart.data.length === 0) {
    validationErrors.push("Chart has no data.");
  }

  chart.data.forEach((item, index) => {
    if (!item.label.trim()) {
      validationErrors.push(`Item ${index + 1} has an empty label.`);
    }

    if (!Number.isFinite(item.value)) {
      validationErrors.push(`Item ${index + 1} has an invalid value.`);
    }

    const duplicate = chart.data.some(
      (other, otherIndex) =>
        otherIndex !== index &&
        other.label.trim().toLowerCase() === item.label.trim().toLowerCase() &&
        item.label.trim() !== ""
    );

    if (duplicate) {
      validationErrors.push(`"${item.label}" is duplicated.`);
    }
  });

  return (
    <div className="chart-editor">
      <div className="editor-header">
        <div>
          <span className="editor-eyebrow">CUSTOMIZATION</span>
          <h3>Chart Editor</h3>
          <p>Customize your visualization</p>
        </div>

        <button className="add-data-button" onClick={addData}>
          <span>+</span> Add Data
        </button>
      </div>

      <div className="editor-section">
        <div className="section-heading">
          <span className="section-icon">✦</span>

<div className={`validation-panel ${validationErrors.length > 0 ? "has-errors" : "is-valid"}`}>
  <div className="validation-header">
    <div>
      <span className="validation-eyebrow">DATA CHECK</span>
      <h4>
        {validationErrors.length > 0
          ? "Issues Detected"
          : "All Checks Passed"}
      </h4>
    </div>

    <span className="validation-count">
      {validationErrors.length > 0
        ? `${validationErrors.length} Issues`
        : "✓ Valid"}
    </span>
  </div>

  {validationErrors.length > 0 ? (
    <ul className="validation-list">
      {validationErrors.map((error, index) => (
        <li key={index}>
          <span>!</span>
          {error}
        </li>
      ))}
    </ul>
  ) : (
    <p className="validation-success">
      Your chart data looks good. No issues found.
    </p>
  )}
</div>

          <h4>General Settings</h4>
        </div>

        <label>Chart Title</label>
        <input
          className="editor-input"
          value={chart.title}
          placeholder="Enter chart title"
          onChange={(e) =>
            onChange({ ...chart, title: e.target.value })
          }
        />

        <label>Chart Type</label>
        <select
          className="editor-input"
          value={chart.type}
          onChange={(e) =>
            onChange({
              ...chart,
              type: e.target.value as ChartType,
            })
          }
        >
          <option value="line">Line</option>
          <option value="area">Area</option>
          <option value="bar">Bar</option>
          <option value="pie">Pie</option>
          <option value="doughnut">Doughnut</option>
        </select>
      </div>

      <div className="editor-section">
        <div className="section-heading">
          <span className="section-icon">◈</span>
          <h4>Appearance</h4>
        </div>

        <div className="color-settings">
          <div className="color-field">
            <label>Background Color</label>
            <div className="color-control">
              <input
                type="color"
                value={chart.backgroundColor}
                onChange={(e) =>
                  onChange({
                    ...chart,
                    backgroundColor: e.target.value,
                  })
                }
              />
              <span>{chart.backgroundColor.toUpperCase()}</span>
            </div>
          </div>

          <div className="color-field">
            <label>Border Color</label>
            <div className="color-control">
              <input
                type="color"
                value={chart.borderColor}
                onChange={(e) =>
                  onChange({
                    ...chart,
                    borderColor: e.target.value,
                  })
                }
              />
              <span>{chart.borderColor.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="editor-section data-section">
        <div className="section-heading data-heading">
          <div>
            <span className="section-icon">▤</span>
            <h4>Data Values</h4>
          </div>

          <span className="data-count">{chart.data.length} Items</span>
        </div>

        <div className="data-list">
          {chart.data.map((item, index) => (
            <div className="data-row" key={index}>
              <span className="data-index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <input
                className="editor-input"
                value={item.label}
                placeholder="Label"
                onChange={(e) =>
                  updateData(index, "label", e.target.value)
                }
              />

              <input
                className="editor-input value-input"
                type="number"
                value={item.value}
                placeholder="Value"
                onChange={(e) =>
                  updateData(index, "value", e.target.value)
                }
              />

              <button
                className="remove-data-button"
                onClick={() => removeData(index)}
                title="Remove data"
                aria-label={`Remove data ${index + 1}`}
              >
                ×
              </button>
            </div>
          ))}

          {chart.data.length === 0 && (
            <div className="empty-data">
              <span>◇</span>
              <p>No data available</p>
              <small>Add an item to get started.</small>
            </div>
          )}
        </div>

        <button
          className="add-data-secondary"
          onClick={addData}
        >
          + Add another data point
        </button>
      </div>
    </div>
  );
}

export default ChartEditor;
