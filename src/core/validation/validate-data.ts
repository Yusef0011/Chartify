
import {
    dataTableSchema,
    dataSourceSchema,
  } from "../schemas/data.schema";
  
  import { DataTable, DataSource } from "../types/data";
  
  export function validateDataTable(data: unknown): data is DataTable {
    return dataTableSchema.safeParse(data).success;
  }
  
  export function validateDataSource(data: unknown): data is DataSource {
    return dataSourceSchema.safeParse(data).success;
  }
  
  export function getDataValidationErrors(data: unknown): string[] {
    const result = dataTableSchema.safeParse(data);
  
    if (result.success) {
      return [];
    }
  
    return result.error.issues.map((issue) => {
      const path = issue.path.join(".");
      return path ? `${path}: ${issue.message}` : issue.message;
    });
  }
  