
export interface DataColumn {
    id: string;
    name: string;
    type: "string" | "number" | "date" | "boolean";
  }
  
  export interface DataTable {
    id: string;
    name: string;
    columns: DataColumn[];
    rows: Record<string, unknown>[];
  }
  
  export interface DataSource {
    id: string;
    name: string;
    format: "json" | "csv" | "manual" | "ai";
    createdAt: string;
    updatedAt: string;
  }
  