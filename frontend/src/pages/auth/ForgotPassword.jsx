import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { forgotPassword } from "../../services/authService";


const ForgotPassword = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (!email.trim()) {
            setError("Please enter your email address.")

            return
        }

        try {
            setLoading(true)

            await forgotPassword(email.trim())

            navigate("/verify-otp", {
                state: { email: email.trim() }
            })
        } catch (error) {
            setError(
                error.response?.data?.message || "Unable to send OTP. Please try again"
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
            <div className="mb-7 text-center">
                <h2 className="text-2xl font-bold text-slate-800">Forgot Password?</h2>
                <p className="mt-2 text-sm text-slate-500">
                    Enter your email address and we'll send you an OTP code to reset your password
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                </div>

                {error && (
                    <p className="text-sm text-red-500">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Sending..." : "Send OTP"}
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">Remember your password? {" "}
                <Link
                    to="/login"
                    className="font-semibold text-violet-600 hover:text-violet-700"
                >
                    Sign In
                </Link>
            </p>
        </div>
    )
}

export default ForgotPassword