import type { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const session = req.session as any;
  
  if (!session.isAdmin) {
    return res.status(403).json({ 
      message: "Forbidden: Admin access required" 
    });
  }

  next();
}
