import { Request, Response } from "express";
import { mockShifts } from "../data/mockData";

export function listMyShifts(req: Request, res: Response) {
  const user = (req as any).user;

  if (!user) {
    return res.status(500).json({ error: "User not found in request" });
  }

  const month = req.query.month as string | undefined; // ej. "2025-11"

  // Turnos del usuario logado
  let shifts = mockShifts.filter((shift) => shift.ownerId === user.id);

  // Si viene ?month=YYYY-MM, filtramos por ese mes
  if (month) {
    shifts = shifts.filter((shift) => shift.date.startsWith(month));
  }

  return res.status(200).json(shifts);
}
