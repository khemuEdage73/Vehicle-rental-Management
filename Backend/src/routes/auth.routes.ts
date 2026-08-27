import { Router } from "express";
import {register, login, refreshToken,getMe, logout} from "../controllers/auth.controller"
import { protect } from "../middlewares/auth.middleware";


const router = Router();


router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshToken);
router.get("/getMe", protect, getMe);
router.post("/logout", logout);



export default router;