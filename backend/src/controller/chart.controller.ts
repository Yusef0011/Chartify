import { processData } from "../core/data.processor";
import { RequestHandler } from "express";
import { validateChart } from "../core/chart.validator";
import { generateChart } from "../core/chart.generator";
import { generateChartFromData } from "../core/chart.generator";
import { ChartType } from "../core/chart.types";

export const validateChartRequest: RequestHandler = (
  req,
  res
) => {
  const isValid = validateChart(req.body);

  if (!isValid) {
    res.status(400).json({
      valid: false,
      error: "Invalid ChartSpec.",
    });
    return;
  }

  res.json({
    valid: true,
    chart: req.body,
  });
};

export const generateChartRequest: RequestHandler = (
  req,
  res
) => {
  try {
    const { title, type, labels, data, seriesLabel, color } = req.body;

    if (
      typeof title !== "string" ||
      !Array.isArray(labels) ||
      !Array.isArray(data)
    ) {
      res.status(400).json({
        error: "Invalid chart generation input.",
      });
      return;
    }

    const chart = generateChart({
      title,
      type,
      labels,
      data,
      seriesLabel,
      color,
    });

    res.status(201).json({
      success: true,
      chart,
    });
  } catch (error) {
    res.status(400).json({
      error:
        error instanceof Error
          ? error.message
          : "Chart generation failed.",
    });
  }
};

export const processChartDataRequest: RequestHandler = (
    req,
    res
  ) => {
    try {
      const { rows, labelColumn, valueColumns } = req.body;
  
      if (
        !Array.isArray(rows) ||
        typeof labelColumn !== "string" ||
        !Array.isArray(valueColumns) ||
        !valueColumns.every((column: unknown) => typeof column === "string")
      ) {
        res.status(400).json({
          error: "Invalid data processing input.",
        });
        return;
      }
  
      const result = processData({
        rows,
        labelColumn,
        valueColumns,
      });
  
      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      res.status(400).json({
        error:
          error instanceof Error
            ? error.message
            : "Data processing failed.",
      });
    }
  };
  
  export const generateChartFromDataRequest: RequestHandler = (
    req,
    res
  ) => {
    try {
      const {
        title,
        type,
        rows,
        labelColumn,
        valueColumns,
      } = req.body;
  
      if (
        typeof title !== "string" ||
        typeof type !== "string" ||
        !Array.isArray(rows) ||
        typeof labelColumn !== "string" ||
        !Array.isArray(valueColumns) ||
        !valueColumns.every(
          (column: unknown) => typeof column === "string"
        )
      ) {
        res.status(400).json({
          error: "Invalid chart input.",
        });
        return;
      }
  
      const processedData = processData({
        rows,
        labelColumn,
        valueColumns,
      });
  
      const chart = generateChartFromData({
        title,
        type: type as ChartType,
        processedData,
      });
  
      res.status(201).json({
        success: true,
        chart,
      });
    } catch (error) {
      res.status(400).json({
        error:
          error instanceof Error
            ? error.message
            : "Chart generation failed.",
      });
    }
  };