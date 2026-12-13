
import { z } from "zod";
import { chartSpecSchema } from "./chart.schema";
import { dataTableSchema } from "./data.schema";

export const chartifyProjectSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  charts: z.array(chartSpecSchema),
  datasets: z.array(dataTableSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const projectMetadataSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  chartCount: z.number().int().nonnegative(),
  updatedAt: z.string().datetime(),
});
