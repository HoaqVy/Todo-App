import express from "express"
import {
    changePassword,
    forgotPassword,
    getMe,
    login,
    register,
    resetPassword,
    sendVerificationEmail,
    updateProfile,
    uploadAvatar,
    verifyEmail,
    verifyOTP
} from "../controllers/authController.js"
import protect from "../middleware/authMiddleware.js"
import upload from "../middleware/uploadMiddleware.js"


const router = express.Router()

//register 
router.post("/register", register)
router.post("/login", login)
router.get("/me", protect, getMe)
router.put("/change-password", protect, changePassword)
router.put("/profile", protect, updateProfile)
router.get("/verify-email", verifyEmail)
router.post("/resend-verification", sendVerificationEmail);
router.post("/forgot-password", forgotPassword)
router.post("/verify-otp", verifyOTP)
router.post("/reset-password", resetPassword)
router.post(
    "/upload-avatar",
    protect,
    upload.single("avatar"),
    uploadAvatar
)

export default router
