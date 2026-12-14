import express from "express"
import {
    changePassword,
    getMe,
    login,
    register,
    sendVerificationEmail,
    updateProfile,
    verifyEmail
} from "../controllers/authController.js"
import protect from "../middleware/authMiddleware.js"


const router = express.Router()

//register 
router.post("/register", register)
router.post("/login", login)
router.get("/me", protect, getMe)
router.put("/change-password", protect, changePassword)
router.put("/profile", protect, updateProfile)
router.get("/verify-email", verifyEmail)
router.post("/resend-verification", sendVerificationEmail);

export default router
