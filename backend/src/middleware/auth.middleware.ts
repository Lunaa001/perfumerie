import { NextFunction, Request, Response } from "express";
import { verifyAdminToken } from "../lib/jwt";

declare global {
  namespace Express {
    interface Request {
      adminId?: string;
    }
  }
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No autorizado" });
  }

  const token = header.slice("Bearer ".length);
  try {
    const payload = verifyAdminToken(token);
    req.adminId = payload.adminId;
    next();
  } catch {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
}
