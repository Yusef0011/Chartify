
import {
    Request,
    Response,
    NextFunction,
    ErrorRequestHandler,
  } from "express";
  
  export const notFound = (
    req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    res.status(404).json({
      error: "Route not found.",
      path: req.originalUrl,
    });
  };
  
  export const errorHandler: ErrorRequestHandler = (
    error,
    _req,
    res,
    _next
  ) => {
    console.error(error);
  
    res.status(500).json({
      error: "Internal server error.",
    });
  };
  