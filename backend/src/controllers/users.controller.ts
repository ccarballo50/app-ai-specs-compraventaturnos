import { Request, Response } from "express";

export function getCurrentUser(req: Request, res: Response) {
  const user = (req as any).user;

  if (!user) {
    return res.status(500).json({ error: "User not found in request" });
  }

  return res.status(200).json(user);
}
