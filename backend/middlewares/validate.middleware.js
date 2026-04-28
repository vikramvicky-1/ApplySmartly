import { z } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    const parsedData = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    // Set transformed data
    if (parsedData.body) req.body = parsedData.body;
    next();
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({
        error: "Validation Failed",
        details: err.flatten().fieldErrors,
      });
    }
    next(err);
  }
};
