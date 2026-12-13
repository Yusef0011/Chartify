
export type ChartType =
  | "line"
  | "bar"
  | "pie"
  | "doughnut"
  | "area"
  | "scatter"
  | "radar"
  | "bubble"
  | "histogram"
  | "mixed";

export interface ChartSeries {
  id: string;
  label: string;
  data: number[];
  color: string;
}

export interface ChartSpec {
  version: 1;
  id: string;
  title: string;
  type: ChartType;
  labels: string[];
  series: ChartSeries[];
  appearance: {
    backgroundColor: string;
    borderColor: string;
  };
}
