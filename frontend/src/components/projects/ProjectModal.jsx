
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

const ProjectModal = ({
    isOpen,
    onClose,
    onSubmit,
    project,
}) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [color, setColor] = useState("#8B5CF6");

    const isEditing = Boolean(project);

    useEffect(() => {
        if (isOpen) {
            setName(project?.name || "");
            setDescription(project?.description || "");
            setColor(project?.color || "#8B5CF6");
        }
    }, [isOpen, project]);

    if (!isOpen) return null;

    const handleSubmit = (event) => {
        event.preventDefault();

        const trimmedName = name.trim();

        if (!trimmedName) return;

        onSubmit({
            ...(project || {}),
            name: trimmedName,
            description: description.trim(),
            color,
            status: project?.status || "Active",
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                {/* Modal Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {isEditing ? "Edit Project" : "Add Project"}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {isEditing
                                ? "Update your project information."
                                : "Create a new project to organize your tasks."}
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

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Project Name */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Project Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="e.g. Portfolio Website"
                            maxLength={100}
                            required
                            className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Description
                            <span className="ml-1 font-normal text-slate-400">
                                (Optional)
                            </span>
                        </label>

                        <textarea
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            placeholder="Describe your project..."
                            rows={3}
                            maxLength={500}
                            className="w-full resize-none rounded-lg border border-slate-200 p-3 text-sm transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>

                    {/* Color */}
                    <div>
                        <label className="mb-3 block text-sm font-medium text-slate-700">
                            Project Color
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

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-slate-800">
                                    {name.trim() || "Project Name"}
                                </p>

                                <p className="truncate text-xs text-slate-400">
                                    {description.trim() || "Project description"}
                                </p>
                            </div>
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
                            {isEditing ? "Save Changes" : "Create Project"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectModal;
