
import { useState } from "react";
import {
    Sun,
    Moon,
    CalendarDays,
    ListTodo,
    Save,
    Monitor,
} from "lucide-react";
import toast from "react-hot-toast";

const Settings = () => {
    const [settings, setSettings] = useState({
        theme: "light",
        weekStart: "monday",
        defaultView: "all",
    });

    const [savedSettings, setSavedSettings] = useState(settings);

    const handleChange = (name, value) => {
        setSettings((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSave = () => {
        setSavedSettings(settings);
        toast.success("Settings saved successfully.");
    };

    const hasChanges =
        JSON.stringify(settings) !== JSON.stringify(savedSettings);

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Settings
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Customize your Todo App experience.
                </p>
            </div>

            {/* Appearance */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                        <Monitor size={21} />
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-800">Appearance</h2>
                        <p className="text-sm text-slate-500">
                            Choose your preferred theme.
                        </p>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <button
                        type="button"
                        onClick={() => handleChange("theme", "light")}
                        className={`rounded-xl border-2 p-4 text-left transition ${settings.theme === "light"
                                ? "border-violet-500 bg-violet-50"
                                : "border-slate-200 hover:border-slate-300"
                            }`}
                    >
                        <Sun size={24} className="mb-3 text-amber-500" />
                        <p className="font-semibold text-slate-800">Light Mode</p>
                        <p className="mt-1 text-xs text-slate-500">
                            Bright and clean appearance.
                        </p>
                    </button>

                    <button
                        type="button"
                        onClick={() => handleChange("theme", "dark")}
                        className={`rounded-xl border-2 p-4 text-left transition ${settings.theme === "dark"
                                ? "border-violet-500 bg-violet-50"
                                : "border-slate-200 hover:border-slate-300"
                            }`}
                    >
                        <Moon size={24} className="mb-3 text-indigo-500" />
                        <p className="font-semibold text-slate-800">Dark Mode</p>
                        <p className="mt-1 text-xs text-slate-500">
                            Comfortable in low-light environments.
                        </p>
                    </button>
                </div>
            </section>

            {/* Calendar Preferences */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                        <CalendarDays size={21} />
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-800">
                            Calendar Preferences
                        </h2>
                        <p className="text-sm text-slate-500">
                            Customize your calendar.
                        </p>
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="weekStart"
                        className="mb-2 block text-sm font-medium text-slate-700"
                    >
                        First Day of Week
                    </label>

                    <select
                        id="weekStart"
                        value={settings.weekStart}
                        onChange={(event) =>
                            handleChange("weekStart", event.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm sm:max-w-xs"
                    >
                        <option value="monday">Monday</option>
                        <option value="sunday">Sunday</option>
                    </select>
                </div>
            </section>

            {/* Task Preferences */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-600">
                        <ListTodo size={21} />
                    </div>
                    <div>
                        <h2 className="font-bold text-slate-800">
                            Task Preferences
                        </h2>
                        <p className="text-sm text-slate-500">
                            Choose how tasks are displayed by default.
                        </p>
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="defaultView"
                        className="mb-2 block text-sm font-medium text-slate-700"
                    >
                        Default Task View
                    </label>

                    <select
                        id="defaultView"
                        value={settings.defaultView}
                        onChange={(event) =>
                            handleChange("defaultView", event.target.value)
                        }
                        className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm sm:max-w-xs"
                    >
                        <option value="all">All Tasks</option>
                        <option value="today">Today</option>
                        <option value="upcoming">Upcoming</option>
                    </select>
                </div>
            </section>

            {/* Save Button */}
            <div className="flex justify-end">
                <button
                    type="button"
                    onClick={handleSave}
                    disabled={!hasChanges}
                    className="flex items-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Save size={17} />
                    Save Settings
                </button>
            </div>
        </div>
    );
};

export default Settings;
