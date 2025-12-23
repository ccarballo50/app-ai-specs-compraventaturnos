// Tipos de dominio para la app de compraventa de turnos

export type UserRole = "adjunto" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export type ShiftType =
  | "manana"
  | "tarde"
  | "festivo_manana"
  | "festivo_tarde";

export interface Shift {
  id: string;
  ownerId: string; // FK → User.id
  date: string;    // usamos string "YYYY-MM-DD" para simplificar
  type: ShiftType;
  service?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export type OfferMode = "vendo" | "compro" | "cambio";

export type OfferStatus = "pendiente" | "validado" | "rechazado" | "cerrado";

export interface Offer {
  id: string;
  shiftId: string;      // FK → Shift.id
  ownerId: string;      // FK → User.id (quien crea la oferta)
  mode: OfferMode;
  status: OfferStatus;
  notes?: string | null;
  matchedUserId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
