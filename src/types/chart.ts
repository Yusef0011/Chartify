
export type ChartType = "line" | "bar" | "pie" | "doughnut" | "area";

export interface ChartDataItem {
  label: string;
  value: number;
}

export interface ChartConfig {
  id: string;
  title: string;
  type: ChartType;
  data: ChartDataItem[];
  backgroundColor: string;
  borderColor: string;
}
