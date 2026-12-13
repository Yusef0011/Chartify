
export interface ProcessDataOptions {
  rows: Record<string, unknown>[];
  labelColumn: string;
  valueColumns: string[];
}

export interface ProcessedData {
  labels: string[];
  series: {
    id: string;
    label: string;
    data: number[];
    color: string;
  }[];
}

const colors = [
  "#F97316",
  "#3B82F6",
  "#22C55E",
  "#A855F7",
  "#EF4444",
  "#EAB308",
];

export function processData(
  options: ProcessDataOptions
): ProcessedData {
  const { rows, labelColumn, valueColumns } = options;

  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("Data rows cannot be empty.");
  }

  if (
    !rows.every(
      (row) =>
        row !== null &&
        typeof row === "object" &&
        !Array.isArray(row)
    )
  ) {
    throw new Error("Every row must be an object.");
  }

  if (
    typeof labelColumn !== "string" ||
    !labelColumn.trim() ||
    !Array.isArray(valueColumns) ||
    valueColumns.length === 0 ||
    !valueColumns.every(
      (column) =>
        typeof column === "string" && column.trim().length > 0
    )
  ) {
    throw new Error("Invalid label or value columns.");
  }

  if (new Set(valueColumns).size !== valueColumns.length) {
    throw new Error("Duplicate value columns are not allowed.");
  }

  if (valueColumns.includes(labelColumn)) {
    throw new Error("Label column cannot be a value column.");
  }

  const labels = rows.map((row) => {
    const value = row[labelColumn];

    if (
      value === null ||
      value === undefined ||
      !["string", "number"].includes(typeof value) ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      throw new Error(`Invalid label in column: ${labelColumn}`);
    }

    return String(value);
  });

  const series = valueColumns.map((column, index) => {
    const data = rows.map((row) => {
      const value = row[column];

      if (
        typeof value !== "number" ||
        !Number.isFinite(value)
      ) {
        throw new Error(`Invalid numeric value in column: ${column}`);
      }

      return value;
    });

    return {
      id: `series-${index + 1}`,
      label: column,
      data,
      color: colors[index % colors.length],
    };
  });

  return { labels, series };
}
