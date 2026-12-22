import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { verifyOTP } from "../../services/authService";


const VerifyOTP  = () => {
    const navigate = useNavigate()
    const location = useLocation()

    const email = location.state?.email || ""

    const [otp, setOtp] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)


    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (!email) {
            setError("Email information is missing. Please try again")
            return

        }

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter a valid 6-digit OTP.");
            return;
        }

        try {
            setLoading(true)

            await verifyOTP(email, otp)

            navigate("/reset-password", {
                state: { email }
            })
        } catch (error) {
            setError(
                error.response?.data?.message || "OTP verification failed. Pleasetry again"
            )
        } finally {
            setLoading(false)
        }

    }

    return (
        <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
            <div className="mb-7 text-center">
                <h2 className="text-2xl font-bold text-slate-800">
                    Verify OTP
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    Enter the 6-digit verification code sent to
                </p>

                <p className="mt-1 text-sm font-semibold text-violet-600">
                    {email || "Your email address"}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        OTP Code
                    </label>

                    <input
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={otp}
                        onChange={(e) =>
                            setOtp(e.target.value.replace(/\D/g, ""))
                        }
                        placeholder="Enter 6-digit OTP"
                        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-center text-lg font-semibold tracking-[0.5em] outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                </div>

                {error && (
                    <p className="text-sm text-red-500">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading || !email}
                    className="w-full rounded-lg bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Verifying..." : "Verify OTP"}
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
                Didn't receive the code?{" "}
                <Link
                    to="/forgot-password"
                    className="font-semibold text-violet-600 hover:text-violet-700"
                >
                    Try again
                </Link>
            </p>
        </div>
    );
}

export default VerifyOTP 