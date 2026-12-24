
import jwt from "jsonwebtoken";
import crypto from "crypto";

import User from "../models/User.js";
import transporter from "../services/emailServices.js";
import { uploadImage } from "../services/cloudinaryService.js";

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

        // Generate email verification token
        const verificationToken = crypto.randomBytes(32).toString("hex")

        //Hash token befor storing it in database
        const hashedToken = crypto
            .createHash("sha256")
            .update(verificationToken)
            .digest("hex")

        //create new user
        const user = await User.create({
            name: normalizedName,
            email: normalizedEmail,
            password,
            emailVerified: false,
            emailVerificationToken: hashedToken,
            emailVerificationExpires: Date.now() + 15 * 60 * 1000
        })

        //Create verification link
        const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`

        //send verification email
        try {
            await transporter.sendMail({
                from: `"Todo App" <${process.env.SMTP_USER}>`,
                to: user.email,
                subject: "Verify Your Todo App Account",
                html: `
        <h1>Welcome to TODO APP!</h1>
        <p>Please click the link below to verify your email address:</p>
        <a href="${verificationUrl}">Verify Email</a>
        <p>This link will expire in 15 minutes.</p>
    `
            });

        } catch (emailError) {
            console.error("Verification email error:", emailError)

            return res.status(503).json({
                success: false,
                message: "Account created, but verification email could not be start. Please try sending the verification email again."
            })
        }

        return res.status(201).json({
            success: true,
            message: "Account created successfully. Please check your email to verify your account",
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
                avatar: req.user.avatar || "",
                bio: req.user.bio || "",
                preferences: req.user.preferences
            }
        })
    } catch (error) {
        console.error("Get current user error: ", error);

        return res.status(500).json({
            success: false,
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
            return res.status(400).json({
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
        if (currentPassword === newPassword) {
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

// Update Profile
export const updateProfile = async (req, res) => {
    try {
        const { name, bio, avatar } = req.body;

        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found.",
            });
        }

        // Update name
        if (name !== undefined) {
            if (typeof name !== "string" || !name.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Name cannot be empty.",
                });
            }

            user.name = name.trim();
        }

        // Update bio
        if (bio !== undefined) {
            if (typeof bio !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid bio value.",
                });
            }

            const trimmedBio = bio.trim();

            if (trimmedBio.length > 300) {
                return res.status(400).json({
                    success: false,
                    message: "Bio must not exceed 300 characters.",
                });
            }

            user.bio = trimmedBio;
        }

        // Update avatar
        if (avatar !== undefined) {
            if (typeof avatar !== "string") {
                return res.status(400).json({
                    success: false,
                    message: "Invalid avatar value.",
                });
            }

            user.avatar = avatar.trim();
        }

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                bio: user.bio,
                preferences: user.preferences,
            },
        });
    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later.",
        });
    }
};

//Update avatar
export const uploadAvatar = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image."
            })
        }

        //upload image to cloudinary
        const uploadedImage = await uploadImage(req.file.buffer)

        const user = await User.findById(req.user._id)

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found."
            })
        }

        //upalod avatar url
        user.avatar = uploadedImage.url

        await user.save()

        return res.status(200).json({
            success: true,
            message: "Avatar uploaded successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                bio: user.bio,
                preferences: user.preferences
            }
        })
    } catch (error) {
        console.error("Upload avatar error:", error)

        return res.status(500).json({
            success: false,
            message: "Unable to upload avatar. Please try again"
        })
    }
}

//send email verification 
export const sendVerificationEmail = async (req, res) => {
    try {
        const { email } = req.body

        if (!email || typeof email !== "string") {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        const user = await User.findOne({
            email: normalizedEmail
        })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            })
        }

        if (user.emailVerified) {
            return res.status(400).json({
                success: false,
                message: "Email has already been verified."
            })
        }


        const now = Date.now();
        const resendWindow = 60 * 60 * 1000; // 1 hour
        const resendCooldown = 60 * 1000; // 60 seconds
        const maxResendCount = 5;

        // Check cooldown
        if (
            user.emailVerificationLastSentAt &&
            now - new Date(user.emailVerificationLastSentAt).getTime() < resendCooldown
        ) {
            return res.status(429).json({
                success: false,
                message: "Please wait 60 seconds before requesting another verification email."
            });
        }

        // Reset resend window if expired
        if (
            !user.emailVerificationResendWindowStart ||
            now - new Date(user.emailVerificationResendWindowStart).getTime() >= resendWindow
        ) {
            user.emailVerificationResendWindowStart = new Date(now);
            user.emailVerificationResendCount = 0;
        }

        // Check maximum resend count
        if (user.emailVerificationResendCount >= maxResendCount) {
            return res.status(429).json({
                success: false,
                message: "You have reached the maximum number of resend requests. Please try again later."
            });
        }


        //Generate verification token 
        const verificationToken = crypto.randomBytes(32).toString("hex")

        //hash token before saving
        user.emailVerificationToken = crypto
            .createHash("sha256")
            .update(verificationToken)
            .digest("hex")

        //token expires in 15 minutes
        user.emailVerificationExpires = Date.now() + 15 * 60 * 1000

        await user.save()

        // Send verification email
        const verificationUrl =
            `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;


        await transporter.sendMail({
            from: `"Todo App" <${process.env.SMTP_USER}>`,
            to: user.email,
            subject: "Verify Your TODO APP Account",
            html: `
        <h1>Welcome to TODO APP!</h1>
        <p>Please click the link below to verify your email address:</p>
        <a href="${verificationUrl}">Verify Email</a>
        <p>This link will expire in 15 minutes.</p>
    `
        });

        // Update resend information after successful email delivery
        user.emailVerificationLastSentAt = new Date(now);
        user.emailVerificationResendCount += 1;

        await user.save();


        return res.status(200).json({
            success: true,
            message: "Verifivation email sent successfully!"
        })
    } catch (error) {
        console.error("Send verification email error.", error)

        return res.status(500).json({
            success: false,
            message: "Unable to send verification email."
        })
    }
}

//Verify Email
export const verifyEmail = async (req, res) => {
    try {
        const { token } = req.query

        //validate token
        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Verification token is required"
            })
        }

        //hash token
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex")

        //find user with valid token
        const user = await User.findOne({
            emailVerificationToken: hashedToken,
            emailVerificationExpires: { $gt: Date.now() }
        })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired verification link"
            })
        }

        //verify email
        user.emailVerified = true
        user.emailVerificationToken = undefined
        user.emailVerificationExpires = undefined

        await user.save()

        return res.status(200).json({
            success: true,
            message: "Email verified successfully. You can now log in."
        })
    } catch (error) {
        console.error("Verify email error:", error)

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })
    }
}

//Forgot password
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body

        //validate email
        if (!email || typeof email !== "string") {
            return res.status(400).json({
                success: false,
                message: "Email is required."
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        //Find user
        const user = await User.findOne({
            email: normalizedEmail
        })

        //Avoid exposing whether an email exists
        if (!user) {
            return res.status(200).json({
                success: true,
                message: "If your email is registered, an OTP has been sent."
            })
        }

        //Generate 6-digit OTP
        const otp = crypto.randomInt(100000, 1000000).toString()

        //hash OTP before storing
        const hashedOTP = crypto
            .createHash("sha256")
            .update(otp)
            .digest("hex")

        //Save OTP and expiration time
        user.resetPasswordOTP = hashedOTP;
        user.resetPasswordOTPExpires = new Date(Date.now() + 5 * 60 * 1000)
        user.resetPasswordVerified = false

        await user.save()

        try {
            //Send OTP Email
            await transporter.sendMail({
                from: `"Todo App" <${process.env.SMTP_USER}>`,
                to: user.email,
                subject: "Reset Your Todo App Password",
                html: `
                    <h2>Password Reset Request</h2>
                    <p>Your OTP code is:</p>
                    <h1 style="letter-spacing: 5px">${otp}</h1>
                    <p>This code will expire in 5 minutes.</p>
                    <p>If you did not request a password reset, please ignore this email.</p>
                `
            })
        } catch (emailError) {
            console.error("Forgot password email error: ", emailError)

            //Clear OTP if email delivery fails
            user.resetPasswordOTP = null
            user.resetPasswordOTPExpires = null
            user.resetPasswordVerified = false

            await user.save()

            return res.status(500).json({
                success: false,
                message: "Unable to send OTP email. Please try again later."
            })
        }
        return res.status(200).json({
            success: true,
            message: "If your email is registered, an OTP has been sent."
        })
    } catch (error) {
        console.error("Forgot password error:", error)

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })
    }
}

//Verify Password Reset OTP
export const verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body

        //validate required fields
        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Email and OTP are required"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        //Find user
        const user = await User.findOne({
            email: normalizedEmail
        })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Invalid or expired OTP"
            })
        }
        //Check OTP expiration
        if (
            !user.resetPasswordOTP ||
            !user.resetPasswordOTPExpires ||
            user.resetPasswordOTPExpires.getTime() < Date.now()
        ) {
            return res.status(400).json({
                success: false,
                message: "OTP is invalid or has expired"
            })
        }

        //hash submitted OTP
        const hashedOTP = crypto
            .createHash("sha256")
            .update(String(otp))
            .digest("hex")

        //Compare OTP
        if (hashedOTP !== user.resetPasswordOTP) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP.",
            });
        }

        //Mark OTP as verified
        user.resetPasswordVerified = true

        //Clean OTP value, retain expiration for reset authorization
        user.resetPasswordOTP = null

        await user.save()

        return res.status(200).json({
            success: true,
            message: "OTP verified successfully. You can now reset your password."
        })
    } catch (error) {
        console.error("Verify OTP error:", error)
        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })
    }
}

//Reset password
export const resetPassword = async (req, res) => {
    try {
        const { email, newPassword, confirmPassword } = req.body

        //validate required fields
        if (!email || !newPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            })
        }

        //validate password length
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        const user = await User.findOne({
            email: normalizedEmail
        })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
        }

        if (
            !user.resetPasswordVerified ||
            !user.resetPasswordOTPExpires ||
            user.resetPasswordOTPExpires.getTime() < Date.now()
        ) {
            return res.status(400).json({
                success: false,
                message: "OTP verification is required or has expired"
            })
        }

        user.password = newPassword

        user.resetPasswordOTP = null;
        user.resetPasswordOTPExpires = null;
        user.resetPasswordVerified = false;

        await user.save()

        return res.status(200).json({
            success: true,
            message: "Password reset successfully. Please log in with your new password."
        })
    } catch (error) {
        console.error("Reset password error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later.",
        });
    }
}