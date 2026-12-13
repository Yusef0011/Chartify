
import { z } from "zod";

export const chartTypes = z.enum([
  "line",
  "bar",
  "pie",
  "doughnut",
  "area",
  "scatter",
  "radar",
  "bubble",
  "histogram",
  "mixed",
]);

export const chartSeriesSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  data: z.array(z.number().finite()),
  color: z.string().min(1),
  type: chartTypes.optional(),
});

export const chartAppearanceSchema = z.object({
  backgroundColor: z.string().min(1),
  borderColor: z.string().min(1),
});

export const chartSpecSchema = z.object({
  version: z.literal(1),
  id: z.string().min(1),
  title: z.string().min(1),
  type: chartTypes,
  labels: z.array(z.string()),
  series: z.array(chartSeriesSchema).min(1),
  appearance: chartAppearanceSchema,
}).superRefine((chart, ctx) => {
  const ids = chart.series.map((series) => series.id);

  if (new Set(ids).size !== ids.length) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Series IDs must be unique.",
      path: ["series"],
    });
  }

  chart.series.forEach((series, index) => {
    if (series.data.length !== chart.labels.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Series data length must match labels length.",
        path: ["series", index, "data"],
      });
    }
  });

  if (
    ["pie", "doughnut"].includes(chart.type) &&
    chart.series.length !== 1
  ) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Pie and doughnut charts support one series.",
      path: ["series"],
    });
  }
});
