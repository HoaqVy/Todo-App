
import { useState } from "react";
import { Camera, UserRound, Mail, Save } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { updateProfile } from "../../services/authService";

const Profile = () => {
    const { user, updateAuthUser } = useAuth()
    const [loading, setLoading] = useState(false)

    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        bio: user?.bio || ""
    })

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!formData.name.trim()) {
            toast.error("Name is required.");
            return;
        }

        try {
            setLoading(true

            )
            const response = await updateProfile({
                name: formData.name.trim(),
                bio: formData.bio.trim(),
            });

            // Update AuthContext and browser storage
            updateAuthUser(response.user);

            // Sync form data with updated user
            setFormData({
                name: response.user.name,
                email: response.user.email,
                bio: response.user.bio || "",
            });

            toast.success("Profile updated successfully.");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to update profile."
            );
        } finally {
            setLoading(false)
        }
    };

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Profile
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Manage your personal information and account details.
                </p>
            </div>

            {/* Profile Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                    <div className="relative">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                            <UserRound size={42} />
                        </div>

                        <button
                            type="button"
                            aria-label="Change profile picture"
                            onClick={() =>
                                toast("Avatar upload will be available later.")
                            }
                            className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-violet-600 text-white hover:bg-violet-700"
                        >
                            <Camera size={15} />
                        </button>
                    </div>

                    <div className="text-center sm:text-left">
                        <h2 className="text-xl font-bold text-slate-800">
                            {formData.name}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {formData.email}
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                            Personal Account
                        </p>
                    </div>
                </div>
            </div>

            {/* Profile Form */}
            <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
                <div className="mb-6">
                    <h2 className="text-lg font-bold text-slate-800">
                        Personal Information
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Update your profile information.
                    </p>
                </div>

                <div className="space-y-5">
                    {/* Full Name */}
                    <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Full Name
                        </label>

                        <div className="relative">
                            <UserRound
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                maxLength={100}
                                required
                                className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                readOnly
                                className="h-11 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                            />
                        </div>
                    </div>

                    {/* Bio */}
                    <div>
                        <label
                            htmlFor="bio"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            About Me
                        </label>

                        <textarea
                            id="bio"
                            name="bio"
                            value={formData.bio}
                            onChange={handleChange}
                            rows={4}
                            maxLength={300}
                            placeholder="Tell us something about yourself..."
                            className="w-full resize-none rounded-lg border border-slate-200 p-3 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>
                </div>

                {/* Submit */}
                <div className="mt-6 flex justify-end border-t border-slate-100 pt-5">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                    >
                        <Save size={17} />
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Profile;
