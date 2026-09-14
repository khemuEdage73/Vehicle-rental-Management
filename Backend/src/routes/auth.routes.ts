import { Router } from "express";
import {register, login, refreshToken,getMe, logout, verifyEmail, resendVerificationOtp, forgotPassword, resetPassword} from "../controllers/auth.controller"
import { protect } from "../middlewares/auth.middleware";


const router = Router();


router.post("/register", register);
router.post("/verify-email", verifyEmail);
router.post("/resend-verification-otp", resendVerificationOtp);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/refresh", refreshToken);
router.get("/getMe", protect, getMe);
router.post("/logout", logout);



export default router;