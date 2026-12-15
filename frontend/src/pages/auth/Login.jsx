import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
    const navigate = useNavigate()
    const { setUser, setToken } = useAuth()

    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [rememberMe, setRememberMe] = useState(false)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (!email.trim() || !password) {
            setError("Please enter your email and password")
            return
        }
        try {
            setLoading(true)

            const data = await loginUser({
                email: email.trim(),
                password
            })

            //save authentication data
            const storage = rememberMe ? localStorage : sessionStorage
            const otherStorage = rememberMe ? sessionStorage : localStorage

            otherStorage.removeItem("token")
            otherStorage.removeItem("user")

            storage.setItem("token", data.token)
            storage.setItem("user", JSON.stringify(data.user))

            //update authContext
            setToken(data.token)
            setUser(data.user)

            navigate("/dashboard", { replace: true })
        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed. Please try again"
            )
        } finally {
            setLoading(false)
        }
    }


    return (
        <div className="w-full rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
            {/* Heading */}
            <div className="mb-8 text-center">
                <h1 className="text-2xl font-bold text-slate-800">
                    Welcome Back
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                    Login to your account
                </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Email Address
                    </label>

                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            placeholder="Enter your email"
                            className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label className="text-sm font-medium text-slate-700">
                            Password
                        </label>

                        <Link
                            to="/forgot-password"
                            className="text-sm font-medium text-violet-600 hover:text-violet-700"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="current-password"
                            className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-12 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                            {showPassword ? (
                                <EyeOff size={20} />
                            ) : (
                                <Eye size={20} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        id="rememberMe"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 accent-violet-600"
                    />

                    <label
                        htmlFor="rememberMe"
                        className="text-sm text-slate-600"
                    >
                        Remember me
                    </label>
                </div>

                {/* Error Message */}
                {error && (
                    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>
            </form>

            {/* Register Link */}
            <p className="mt-6 text-center text-sm text-slate-500">
                Don't have an account?{" "}
                <Link
                    to="/register"
                    className="font-semibold text-violet-600 hover:text-violet-700"
                >
                    Sign Up
                </Link>
            </p>
        </div>
    );
}

export default Login