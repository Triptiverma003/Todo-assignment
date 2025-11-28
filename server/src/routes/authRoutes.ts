import { Router } from "express";
import { signup, login, forgotPassword, resetPassword } from "../controllers/authController";
import { validate } from "../middleware/zodMiddleware";
import { z } from "zod";

const router = Router();

router.post(
  "/signup",
  validate(
    z.object({
      name: z.string().min(2),
      email: z.string().email(),
      password: z.string().min(6)
    })
  ),
  signup
);

router.post(
  "/login",
  validate(
    z.object({
      email: z.string().email(),
      password: z.string().min(6)
    })
  ),
  login
);

router.post(
  "/forgot-password",
  validate(z.object({ email: z.string().email() })),
  forgotPassword
);

router.post(
  "/reset-password/:token",
  validate(z.object({ password: z.string().min(6) })),
  resetPassword
);

export default router;
