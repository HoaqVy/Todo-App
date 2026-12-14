import jwt from "jsonwebtoken"
import User from "../models/User.js"

const protect = async (req, res, next) => {
    try {
        let token

        // get token from authorization header
        if (
            req.headers.authorization && req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1]
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. Please login"
            })
        }

        //verify token 
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // find user
        const user = await User.findById(decoded.id).select("-password")

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists"
            })
        }

        //attach user to request
        req.user = user
        next()
    }
    catch (error) {
        console.error("Authentication error:", error.message)

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Please login again"
        })
    }
}

export default protect