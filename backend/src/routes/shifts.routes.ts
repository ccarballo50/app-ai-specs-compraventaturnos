import { Router } from "express";
import { listMyShifts } from "../controllers/shifts.controller";

const router = Router();

// GET /shifts
router.get("/", listMyShifts);

export default router;
