
import { ChartSpec } from "../../core/types/chart-spec";

export type SupportedChartType =
  | "line"
  | "bar"
  | "pie"
  | "doughnut"
  | "radar";

export interface ChartJSAdapterConfig {
  type: SupportedChartType;
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string;
      borderColor: string;
      borderWidth: number;
      fill?: boolean;
    }[];
  };
  options: {
    responsive: boolean;
    maintainAspectRatio: boolean;
    plugins: {
      title: {
        display: boolean;
        text: string;
      };
    };
  };
}

export type ChartJSAdapterInput = ChartSpec;
