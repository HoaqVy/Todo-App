
import {
    FolderKanban,
    Pencil,
    Trash2,
} from "lucide-react";

const ProjectCard = ({ project, onEdit, onDelete }) => {
    const progress =
        project.totalTasks === 0
            ? 0
            : Math.round(
                (project.completedTasks / project.totalTasks) * 100
            );

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                        backgroundColor: `${project.color}15`,
                        color: project.color,
                    }}
                >
                    <FolderKanban size={23} />
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={() => onEdit(project)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-violet-600"
                        aria-label="Edit project"
                    >
                        <Pencil size={16} />
                    </button>

                    <button
                        onClick={() => onDelete(project.id)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete project"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            {/* Project Information */}
            <div className="mt-5">
                <h3 className="font-semibold text-slate-800">
                    {project.name}
                </h3>

                <p className="mt-1 min-h-10 text-sm text-slate-500">
                    {project.description || "No description provided."}
                </p>
            </div>

            {/* Progress */}
            <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">
                        Progress
                    </span>

                    <span className="text-xs font-semibold text-slate-700">
                        {progress}%
                    </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full rounded-full transition-all"
                        style={{
                            width: `${progress}%`,
                            backgroundColor: project.color,
                        }}
                    />
                </div>
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs text-slate-500">
                    {project.completedTasks} / {project.totalTasks} tasks completed
                </span>

                <span
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                        backgroundColor: `${project.color}15`,
                        color: project.color,
                    }}
                >
                    {project.status}
                </span>
            </div>
        </div>
    );
};

export default ProjectCard;
