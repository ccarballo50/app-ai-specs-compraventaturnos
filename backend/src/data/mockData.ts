import { Shift, Offer } from "../domain/types";

// Usamos el mismo ID de usuario que en el mockUser
export const CESAR_ID = "11111111-1111-1111-1111-111111111111";

// Turnos de ejemplo
export const mockShifts: Shift[] = [
  {
    id: "shift-1",
    ownerId: CESAR_ID,
    date: "2025-11-20",
    type: "manana",
    service: "Urgencias",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "shift-2",
    ownerId: CESAR_ID,
    date: "2025-11-20",
    type: "tarde",
    service: "Urgencias",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "shift-3",
    ownerId: CESAR_ID,
    date: "2025-11-25",
    type: "festivo_tarde",
    service: "Urgencias",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Ofertas de ejemplo
export const mockOffers: Offer[] = [
  {
    id: "offer-1",
    shiftId: "shift-2",      // vende la tarde del 20/11
    ownerId: CESAR_ID,
    mode: "vendo",
    status: "validado",
    notes: "Puedo cambiarla por otra tarde o que la coja alguien",
    matchedUserId: null,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "offer-2",
    shiftId: "shift-3",      // festivo tarde 25/11
    ownerId: CESAR_ID,
    mode: "cambio",
    status: "pendiente",
    notes: "Cambio este festivo por otro festivo similar",
    matchedUserId: null,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];
