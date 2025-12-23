import { Request, Response, NextFunction } from "express";

interface MockUser {
  id: string;
  name: string;
  email: string;
  role: "adjunto" | "admin";
}

// Middleware que simula un usuario autenticado
export function mockUser(req: Request, _res: Response, next: NextFunction) {
  const user: MockUser = {
    id: "11111111-1111-1111-1111-111111111111",
    name: "Dr. César Carballo",
    email: "cesar@example.com",
    role: "adjunto"
  };

  // Para no pelearnos con TypeScript ahora, usamos any
  (req as any).user = user;

  next();
}
