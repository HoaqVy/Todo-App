
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
} from "lucide-react";
import { registerUser } from "../../services/authService";

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [acceptedTerms, setAcceptedTerms] = useState(false);

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    const handleSubmit = async (e) => {
        e.preventDefault()

        setError("")
        setSuccess("")

        if (!email.trim() || !name.trim() || !password || !confirmPassword) {
            setError("Please fill in all fields.")

            return
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters.")
            return
        }

        if (password !== confirmPassword) {
            setError("Password do not match")
            return
        }

        if (!acceptedTerms) {
            setError("Please accept the Terms & Conditions.")
        }

        try {
            setLoading(true)

            const data = await registerUser({
                name: name.trim(),
                email: email.trim(),
                password
            })

            setSuccess(
                data.message || "Account created successfully. Please check your email"
            )

            setName("")
            setEmail("")
            setPassword("")
            setConfirmPassword("")
            setAcceptedTerms(false)
        } catch (error) {
            setError(
                error.response?.data?.message || "Registration failed. Please try again."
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
                    Create Account
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                    Start organizing your tasks today
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Full Name
                    </label>

                    <div className="relative">
                        <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            autoComplete="name"
                            className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>
                </div>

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
                            placeholder="Enter your email"
                            autoComplete="email"
                            className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Password
                    </label>

                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            autoComplete="new-password"
                            className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-12 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Confirm Password
                    </label>

                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm your password"
                            autoComplete="new-password"
                            className="w-full rounded-lg border border-slate-200 py-3 pl-11 pr-12 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />

                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2">
                    <input
                        type="checkbox"
                        id="terms"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-1 h-4 w-4 accent-violet-600"
                    />

                    <label htmlFor="terms" className="text-sm text-slate-600">
                        I agree to the Terms & Conditions
                    </label>
                </div>

                {error && (
                    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
                )}

                {success && (
                    <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">{success}</p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Creating Account..." : "Create Account"}
                </button>
            </form>

            {/* Login Link */}
            <p className="mt-6 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                    to="/login"
                    className="font-semibold text-violet-600 hover:text-violet-700"
                >
                    Sign In
                </Link>
            </p>
        </div>
    );
};

export default Register;
