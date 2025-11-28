import { ZodObject } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate =
  (schema: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({ ...req.body, ...req.params, ...req.query });
      next();
    } catch (err: any) {
      return res.status(400).json({ errors: err.errors });
    }
  };
