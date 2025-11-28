import { Request, Response, NextFunction } from "express";
import Log from "../models/Log";

export const errorHandler = async (err: any, req: Request, res: Response, _next: NextFunction) => {
  await Log.create({
    message: err.message,
    stack: err.stack,
    route: req.originalUrl
  });

  res.status(err.status || 500).json({
    message: err.message || "Something went wrong"
  });
};
