
import { ChartSpec, ChartType } from "../types/chart-spec";

export function createChartSpec(
  id: string,
  title = "Untitled Chart",
  type: ChartType = "line"
): ChartSpec {
  return {
    version: 1,
    id,
    title,
    type,
    labels: [],
    series: [
      {
        id: `${id}-series-1`,
        label: "Series 1",
        data: [],
        color: "#F59E0B",
      },
    ],
    appearance: {
      backgroundColor: "#111827",
      borderColor: "#F59E0B",
    },
  };
}
