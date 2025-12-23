import { Router } from "express";
import { getCurrentUser } from "../controllers/users.controller";

const router = Router();

// GET /users/me
router.get("/me", getCurrentUser);

export default router;
