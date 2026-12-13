
export type ChartifyErrorCode =
  | "INVALID_CHART"
  | "INVALID_DATA"
  | "UNSUPPORTED_CHART_TYPE"
  | "PARSING_ERROR"
  | "GENERATION_ERROR"
  | "STORAGE_ERROR"
  | "AI_ERROR"
  | "EXPORT_ERROR";

export class ChartifyError extends Error {
  public readonly code: ChartifyErrorCode;
  public readonly details?: unknown;

  constructor(
    code: ChartifyErrorCode,
    message: string,
    details?: unknown
  ) {
    super(message);

    this.name = "ChartifyError";
    this.code = code;
    this.details = details;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
