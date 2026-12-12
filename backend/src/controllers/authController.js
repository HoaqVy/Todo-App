
import jwt from "jsonwebtoken";
import User from "../models/User.js";

import bcrypt from "bcryptjs";


// Generate JWT Token
const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "7d",
        }
    );
};

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required.",
            });
        }

        // Find existing user
        const user = await User.findOne({
            email: email.trim().toLowerCase(),
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        // check email verification 
        if (!user.emailVerified) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email before logging in"
            })
        }

        // Generate token
        const token = generateToken(user._id);

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar || "",
                bio: user.bio || "",
                preferences: user.preferences,
            },
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later.",
        });
    }
};

// Register
export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body

        //validate required fields 
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email and password"
            })
        }

        // validate password length
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters"
            })
        }

        // Normalize input 
        const normalizedName = name.trim()
        const normalizedEmail = email.trim().toLowerCase()

        if (!normalizedName || !normalizedEmail) {
            return res.status(400).json({
                success: false,
                message: "Name and Email cannot be empty"
            })
        }

        // check existing email
        const existingUser = await User.findOne({
            email: normalizedEmail
        })
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "This email is already registered"
            })
        }

        //create new user 
        // password is automatically hashed by User Model
        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password,
            emailVerified: false
        })

        return res.status(201).json({
            success: true,
            message: "Account created successfully. Please verify your email",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                emailVerified: user.emailVerified
            }
        })
    }
    catch (error) {
        console.error("Register error:", error)

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This email is already registered"
            })
        }

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later"
        })
    }
}

//Get current user 
export const getMe = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                avatar: req.user.avata || "",
                bio: req.user.bio || "",
                preferences: req.user.preferences
            }
        })
    } catch (error) {
        console.error("Get current user error: ", error);

        return res.status(500).json({
            succe: false,
            message: "Server error. Please try again later"
        })
    }
}

//Change password
export const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body

        //validate required fields 
        if (!currentPassword || !newPassword || !confirmPassword) {
            return req.status(400).json({
                success: false,
                message: "Please provide all required fields"
            })
        }

        //validate new password length
        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "New password must be at least 6 characters."
            })
        }

        //check password confirmation 
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "New password and confirmation do not match."
            })
        }

        //prevent using the same password
        if (confirmPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from current password."
            })
        }

        //Find current user
        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            })
        }

        //verify current password
        const isPasswordValid = await user.comparePassword(currentPassword)

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect."
            })
        }

        //update password
        user.password = newPassword
        await user.save()

        return res.status(200).json({
            success: true,
            message: "Password changed successfully."
        })
    } catch (error) {
        console.error("Change password error:", error)

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })

    }
}

//update profile
export const updateProfile = async (req, res) => {
    try {
        const { name, bio, avatar } = req.body

        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        //update name
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Name cannot be empty"
                })
            }

            user.name = name.trim()
        }

        //update bio
        if (bio !== undefined) {
            if (typeof bio !== "string" || bio.length > 300) {
                return res.status(400).json({
                    success: false,
                    message: "Bio must not exceed 300 characters."
                })
            }
            user.bio = bio.trim()
        }

        //update avata
        if (avatar !== undefined) {
            if (typeof avatar !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid avatar value.",
                });
            }

            user.avatar = avatar.trim();
        }

        await user.save()

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avata: user.avatar,
                bio: user.bio,
                preferences: user.preferences
            }
        })
    }
    catch (error) {
        console.error("Update profile error", error)

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })

    }
}