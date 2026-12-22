import express from "express";
import { createUser, loginUser, getProfile } from "../controllers/authController.js";
import { authenticateUser } from "../middleware/authenticateUser.js";

const router = express.Router();

router.post("/register", createUser);
router.post("/login", loginUser);
router.get("/profile", authenticateUser, getProfile);

export default router;   