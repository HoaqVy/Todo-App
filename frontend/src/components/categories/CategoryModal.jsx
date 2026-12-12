
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const colorOptions = [
    { name: "Violet", value: "#8B5CF6" },
    { name: "Blue", value: "#3B82F6" },
    { name: "Green", value: "#22C55E" },
    { name: "Orange", value: "#F97316" },
    { name: "Red", value: "#EF4444" },
    { name: "Pink", value: "#EC4899" },
];

const CategoryModal = ({
    isOpen,
    onClose,
    onSubmit,
    category,
}) => {
    const [name, setName] = useState("");
    const [color, setColor] = useState("#8B5CF6");

    const isEditing = Boolean(category);

    useEffect(() => {
        if (isOpen) {
            setName(category?.name || "");
            setColor(category?.color || "#8B5CF6");
        }
    }, [isOpen, category]);

    if (!isOpen) return null;

    const handleSubmit = (event) => {
        event.preventDefault();

        const trimmedName = name.trim();

        if (!trimmedName) return;

        onSubmit({
            ...(category || {}),
            name: trimmedName,
            color,
            colorName:
                colorOptions.find((item) => item.value === color)?.name ||
                "Custom color",
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                {/* Modal Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {isEditing ? "Edit Category" : "Add Category"}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {isEditing
                                ? "Update your category information."
                                : "Create a new category for your tasks."}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Modal Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Category Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="e.g. Work, Personal, Study"
                            maxLength={50}
                            required
                            className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>

                    <div>
                        <label className="mb-3 block text-sm font-medium text-slate-700">
                            Choose Color
                        </label>

                        <div className="flex flex-wrap gap-3">
                            {colorOptions.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setColor(option.value)}
                                    title={option.name}
                                    aria-label={`Choose ${option.name}`}
                                    aria-pressed={color === option.value}
                                    className={`flex h-10 w-10 items-center justify-center rounded-full transition ${color === option.value
                                            ? "ring-2 ring-violet-500 ring-offset-2"
                                            : "hover:scale-110"
                                        }`}
                                    style={{ backgroundColor: option.value }}
                                >
                                    {color === option.value && (
                                        <span className="text-sm font-bold text-white">
                                            ✓
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Preview */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-slate-400">
                            Preview
                        </p>

                        <div className="flex items-center gap-3">
                            <div
                                className="flex h-10 w-10 items-center justify-center rounded-xl"
                                style={{
                                    backgroundColor: `${color}15`,
                                    color,
                                }}
                            >
                                <span className="text-lg">📁</span>
                            </div>

                            <span className="text-sm font-semibold text-slate-800">
                                {name.trim() || "Category Name"}
                            </span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={!name.trim()}
                            className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isEditing ? "Save Changes" : "Create Category"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CategoryModal;
