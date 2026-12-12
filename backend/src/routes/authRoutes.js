import express from "express"
import {
    changePassword,
    getMe,
    login,
    register,
    updateProfile
} from "../controllers/authController.js"
import protect from "../middleware/authMiddleware.js"


const router = express.Router()

//register 
router.post("/register", register)
router.post("/login", login)
router.get("/me", protect, getMe)
router.put("/change-password", protect, changePassword)
router.put("/profile", protect, updateProfile)

export default router
