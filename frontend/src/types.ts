export type UserRole = "adjunto" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export type ShiftType =
  | "manana"
  | "tarde"
  | "festivo_manana"
  | "festivo_tarde";

export interface Shift {
  id: string;
  ownerId: string;
  date: string;      // "YYYY-MM-DD"
  type: ShiftType;
  service?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type OfferMode = "vendo" | "compro" | "cambio";

export type OfferStatus = "pendiente" | "validado" | "rechazado" | "cerrado";

export interface Offer {
  id: string;
  shiftId: string;
  ownerId: string;
  mode: OfferMode;
  status: OfferStatus;
  notes?: string | null;
  matchedUserId?: string | null;
  createdAt?: string;
  updatedAt?: string;
}
