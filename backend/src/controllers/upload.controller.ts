import { Request, Response } from "express";
import { ApiError } from "../middleware/error.middleware";

export async function uploadImage(req: Request, res: Response) {
  if (!req.file) throw new ApiError(400, "No se recibió ningún archivo");
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
}
