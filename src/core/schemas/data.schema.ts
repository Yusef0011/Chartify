
import { z } from "zod";

export const dataColumnSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  type: z.enum(["string", "number", "date", "boolean"]),
});

export const dataTableSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  columns: z.array(dataColumnSchema).min(1),
  rows: z.array(z.record(z.string(), z.unknown())),
}).superRefine((table, ctx) => {
  const columnIds = table.columns.map((column) => column.id);

  if (new Set(columnIds).size !== columnIds.length) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Column IDs must be unique.",
      path: ["columns"],
    });
  }

  table.rows.forEach((row, rowIndex) => {
    table.columns.forEach((column) => {
      if (!(column.id in row)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Missing value for column: ${column.name}`,
          path: ["rows", rowIndex, column.id],
        });
      }
    });
  });
});

export const dataSourceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  format: z.enum(["json", "csv", "manual", "ai"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
