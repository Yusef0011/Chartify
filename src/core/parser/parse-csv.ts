
import { ChartifyError } from "../types/errors";

export function parseCSV(input: string): string[][] {
  try {
    const rows: string[][] = [];
    let row: string[] = [];
    let cell = "";
    let insideQuotes = false;

    for (let i = 0; i < input.length; i++) {
      const char = input[i];
      const nextChar = input[i + 1];

      if (char === '"' && insideQuotes && nextChar === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === "," && !insideQuotes) {
        row.push(cell.trim());
        cell = "";
      } else if (
        (char === "\n" || char === "\r") &&
        !insideQuotes
      ) {
        if (char === "\r" && nextChar === "\n") i++;

        row.push(cell.trim());

        if (row.some((value) => value !== "")) {
          rows.push(row);
        }

        row = [];
        cell = "";
      } else {
        cell += char;
      }
    }

    if (insideQuotes) {
      throw new Error("Unclosed quoted field.");
    }

    row.push(cell.trim());

    if (row.some((value) => value !== "")) {
      rows.push(row);
    }

    if (rows.length === 0) {
      throw new Error("CSV file is empty.");
    }

    const columnCount = rows[0].length;

    if (rows.some((item) => item.length !== columnCount)) {
      throw new Error("CSV rows have different column counts.");
    }

    return rows;
  } catch (error) {
    throw new ChartifyError(
      "PARSING_ERROR",
      "Failed to parse CSV data.",
      error
    );
  }
}
