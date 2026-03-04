import express from "express";
import { register, login } from "../controllers/authController";
import { validate } from "../middleware/validate";
import { registerSchema, loginSchema } from "../validators/authValidator";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;