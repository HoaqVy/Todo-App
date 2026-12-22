import { createContext, useContext, useEffect, useState } from "react";
import { getMe } from "../services/authService";

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser =
            localStorage.getItem("user") ||
            sessionStorage.getItem("user")

        try {
            return storedUser ? JSON.parse(storedUser) : null
        } catch {
            localStorage.removeItem("user")
            sessionStorage.removeItem("user")
            return null
        }
    })

    const [token, setToken] = useState(() => {
        return (
            localStorage.getItem("token") ||
            sessionStorage.getItem("token")
        )
    })

    const [loading, setLoading] = useState(true)

    const isAuthenticated = Boolean(token && user)

    const logout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")

        sessionStorage.removeItem("token")
        sessionStorage.removeItem("user")

        setToken(null)
        setUser(null)
    }

    //Update authenticated user
    const updateAuthUser = (updatedUser) => {
        setUser(updatedUser)

        const storage = localStorage.getItem("token")
            ? localStorage
            : sessionStorage

        storage.setItem("user", JSON.stringify(updatedUser))
    }

    useEffect(() => {
        const verifyToken = async () => {
            const storedToken = localStorage.getItem("token") || sessionStorage.getItem("token")

            if (!storedToken) {
                setLoading(false)
                return
            }
            try {
                const data = await getMe()

                setUser(data.user)
                const storage = localStorage.getItem("token") ? localStorage : sessionStorage

                storage.setItem("user", JSON.stringify(data.user))
            } catch (error) {
                console.error("Verify token error:", error)
                logout()
            } finally {
                setLoading(false)
            }
        }

        verifyToken()
    }, [])

    const value = {
        user,
        token,
        isAuthenticated,
        loading,
        setUser,
        setToken,
        updateAuthUser,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider")
    }
    return context
}