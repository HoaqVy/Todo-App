
import { useState } from "react";
import { LockKeyhole, Save, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { changePassword } from "../../services/authService";

const Settings = () => {
    const [formData, setFormData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false
    })


    const togglePasswordVisibility = (field) => {
        setShowPassword((previous) => ({
            ...previous,
            [field]: !previous[field]
        }))
    }
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (
            !formData.currentPassword ||
            !formData.newPassword ||
            !formData.confirmPassword
        ) {
            toast.error("Please fill in all fields.");
            return;
        }

        if (formData.newPassword.length < 6) {
            toast.error("New password must be at least 6 characters.");
            return;
        }

        if (formData.newPassword !== formData.confirmPassword) {
            toast.error("New passwords do not match.");
            return;
        }

        if (formData.currentPassword === formData.newPassword) {
            toast.error("New password must be different from current password.");
            return;
        }

        setShowPassword({
            currentPassword: false,
            newPassword: false,
            confirmPassword: false,
        });
        
        try {
            setLoading(true);

            const response = await changePassword(
                formData.currentPassword,
                formData.newPassword,
                formData.confirmPassword
            );

            toast.success(
                response.message || "Password changed successfully."
            );

            setFormData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to change password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-auto max-w-3xl space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Change Password
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Update your password to keep your account secure.
                </p>
            </div>

            {/* Change Password Form */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                        <LockKeyhole size={22} />
                    </div>

                    <div>
                        <h2 className="font-bold text-slate-800">
                            Account Security
                        </h2>
                        <p className="text-sm text-slate-500">
                            Enter your current and new password.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Current Password */}
                    <div>
                        <label
                            htmlFor="currentPassword"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Current Password
                        </label>

                        <div className="relative">
                            <input
                                id="currentPassword"
                                name="currentPassword"
                                type={showPassword.currentPassword ? "text" : "password"}
                                value={formData.currentPassword}
                                onChange={handleChange}
                                placeholder="Enter current password"
                                autoComplete="current-password"
                                className="h-11 w-full rounded-lg border border-slate-200 px-3 pr-11 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />

                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility("currentPassword")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600"
                            >
                                {showPassword.currentPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* New Password */}
                    <div>
                        <label
                            htmlFor="newPassword"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            New Password
                        </label>

                        <div className="relative">
                            <input
                                id="newPassword"
                                name="newPassword"
                                type={showPassword.newPassword ? "text" : "password"}
                                value={formData.newPassword}
                                onChange={handleChange}
                                placeholder="Enter new password"
                                autoComplete="new-password"
                                className="h-11 w-full rounded-lg border border-slate-200 px-3 pr-11 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />

                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility("newPassword")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600"
                            >
                                {showPassword.newPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />}
                            </button>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">
                            Password must be at least 6 characters.
                        </p>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Confirm New Password
                        </label>

                        <div className="relative">
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showPassword.confirmPassword ? "text" : "password"}
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm new password"
                                autoComplete="new-password"
                                className="h-11 w-full rounded-lg border border-slate-200 px-3 pr-11 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />

                            <button
                                type="button"
                                onClick={() => togglePasswordVisibility("confirmPassword")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-violet-600"
                            >
                                {showPassword.confirmPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end border-t border-slate-100 pt-5">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Save size={17} />
                            {loading ? "Updating..." : "Update Password"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default Settings;
