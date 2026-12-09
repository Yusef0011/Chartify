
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

  return (
    <div className="chart-editor">
      <div className="editor-header">
        <h3>Chart Editor</h3>
        <button onClick={addData}>+ Add Data</button>
      </div>

      <label>Chart Title</label>
      <input
        value={chart.title}
        onChange={(e) =>
          onChange({ ...chart, title: e.target.value })
        }
      />

      <label>Chart Type</label>
      <select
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

      <div className="color-settings">
        <h3>Appearance</h3>

        <div className="color-field">
          <label>Background Color</label>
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
        </div>

        <div className="color-field">
          <label>Border Color</label>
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
        </div>
      </div>

      <div className="data-list">
        <h3>Data Values</h3>

        {chart.data.map((item, index) => (
          <div className="data-row" key={index}>
            <input
              value={item.label}
              onChange={(e) =>
                updateData(index, "label", e.target.value)
              }
            />

            <input
              type="number"
              value={item.value}
              onChange={(e) =>
                updateData(index, "value", e.target.value)
              }
            />

            <button onClick={() => removeData(index)}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChartEditor;
