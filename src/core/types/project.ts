
import { ChartSpec } from "./chart-spec";
import { DataTable } from "./data";

export interface ChartifyProject {
  id: string;
  name: string;
  charts: ChartSpec[];
  datasets: DataTable[];
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMetadata {
  id: string;
  name: string;
  chartCount: number;
  updatedAt: string;
}
