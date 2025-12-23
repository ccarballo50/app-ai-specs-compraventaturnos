import { Router } from "express";
import {
  listOffers,
  createOffer,
  acceptOffer,
  validateOffer
} from "../controllers/offers.controller";

const router = Router();

// GET /offers
router.get("/", listOffers);

// POST /offers
router.post("/", createOffer);

// POST /offers/:offerId/accept
router.post("/:offerId/accept", acceptOffer);

// POST /admin/offers/:offerId/validate
router.post("/admin/offers/:offerId/validate", validateOffer);

export default router;
