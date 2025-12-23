import { Request, Response } from "express";
import { mockOffers, mockShifts, CESAR_ID } from "../data/mockData";
import { Offer, OfferStatus, OfferMode } from "../domain/types";

// GET /offers
export function listOffers(req: Request, res: Response) {
  const status = req.query.status as OfferStatus | undefined;
  const month = req.query.month as string | undefined; // "YYYY-MM"

  let offers: Offer[] = mockOffers;

  // Filtrar por status si se indica
  if (status) {
    offers = offers.filter((offer) => offer.status === status);
  }

  // Filtrar por mes usando la fecha del turno
  if (month) {
    offers = offers.filter((offer) => {
      const shift = mockShifts.find((s) => s.id === offer.shiftId);
      if (!shift) return false;
      return shift.date.startsWith(month);
    });
  }

  return res.status(200).json(offers);
}

// POST /offers
export function createOffer(req: Request, res: Response) {
  const user = (req as any).user;

  if (!user) {
    return res.status(500).json({ error: "User not found in request" });
  }

  const { shiftId, mode, notes } = req.body as {
    shiftId?: string;
    mode?: OfferMode;
    notes?: string;
  };

  if (!shiftId || !mode) {
    return res.status(400).json({ error: "shiftId and mode are required" });
  }

  // Comprobar que el turno existe y es del usuario (de momento)
  const shift = mockShifts.find((s) => s.id === shiftId);
  if (!shift) {
    return res.status(404).json({ error: "Shift not found" });
  }

  if (shift.ownerId !== user.id) {
    return res.status(403).json({ error: "You can only create offers for your own shifts" });
  }

  const newOffer: Offer = {
    id: `offer-${mockOffers.length + 1}`,
    shiftId,
    ownerId: user.id,
    mode,
    status: "pendiente",
    notes: notes ?? null,
    matchedUserId: null,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  mockOffers.push(newOffer);

  return res.status(201).json(newOffer);
}

// POST /offers/:offerId/accept
export function acceptOffer(req: Request, res: Response) {
  const user = (req as any).user;
  const { offerId } = req.params;

  if (!user) {
    return res.status(500).json({ error: "User not found in request" });
  }

  const offer = mockOffers.find((o) => o.id === offerId);

  if (!offer) {
    return res.status(404).json({ error: "Offer not found" });
  }

  if (offer.status !== "validado" && offer.status !== "pendiente") {
    return res.status(400).json({ error: "Offer cannot be accepted in its current status" });
  }

  offer.status = "cerrado";
  offer.matchedUserId = user.id;
  offer.updatedAt = new Date();

  return res.status(200).json(offer);
}

// POST /admin/offers/:offerId/validate
export function validateOffer(req: Request, res: Response) {
  const user = (req as any).user;
  const { offerId } = req.params;
  const { action } = req.body as { action?: "validar" | "rechazar" };

  if (!user) {
    return res.status(500).json({ error: "User not found in request" });
  }

  // De momento no filtramos por rol; más adelante exigiremos role = "admin"
  if (!action || (action !== "validar" && action !== "rechazar")) {
    return res.status(400).json({ error: "action must be 'validar' or 'rechazar'" });
  }

  const offer = mockOffers.find((o) => o.id === offerId);

  if (!offer) {
    return res.status(404).json({ error: "Offer not found" });
  }

  if (action === "validar") {
    offer.status = "validado";
  } else {
    offer.status = "rechazado";
  }

  offer.updatedAt = new Date();

  return res.status(200).json(offer);
}
