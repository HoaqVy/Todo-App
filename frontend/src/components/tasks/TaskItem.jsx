
import { CalendarDays, Flag, Pencil, Trash2 } from "lucide-react";

const priorityStyles = {
    high: "bg-red-50 text-red-600",
    medium: "bg-amber-50 text-amber-600",
    low: "bg-green-50 text-green-600",
};

const statusLabels = {
    todo: "To do",
    "in-progress": "In Progress",
    completed: "Completed"
}

const TaskItem = ({ task, onEdit, onDelete, onToggleStatus }) => {
    const isCompleted = task.status === "completed";

    const formattedDate = task.dueDate
        ? new Date(task.dueDate).toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric"
        })
        : "No due date"

    return (
        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:shadow-sm">
            {/* Checkbox */}
            <input
                type="checkbox"
                checked={isCompleted}
                onChange={() => onToggleStatus(task)}
                aria-label={`Mark ${task.title} as completed`}
                className="h-4 w-4 cursor-pointer accent-violet-600"
            />

            {/* Task Information */}
            <div className="min-w-0 flex-1">
                <h3
                    className={`truncate text-sm font-semibold ${isCompleted
                        ? "text-slate-400 line-through"
                        : "text-slate-800"
                        }`}
                >
                    {task.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                        <CalendarDays size={14} />
                        {formattedDate}
                    </span>

                    <span className="flex items-center gap-1">
                        <Flag size={14} />
                        {task.priority}
                    </span>
                </div>
            </div>

            {/* Status */}
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {statusLabels[task.status] || task.status}
            </span>

            {/* Priority */}
            <span
                className={`hidden shrink-0 rounded-full px-3 py-1 text-xs font-medium sm:inline-flex ${priorityStyles[task.priority] || "bg-slate-100 text-slate-500"
                    }`}
            >
                {task.priority}
            </span>

            <button
                type="button"
                onClick={() => onEdit(task)}
                aria-label={`Edit ${task.title}`}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-violet-50 hover:text-violet-600"
            >
                <Pencil size={17} />
            </button>

            <button
                type="button"
                onClick={() => onDelete(task)}
                aria-label={`Delete ${task.title}`}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600">
                <Trash2 size={17} />
            </button>
        </div>
    );
};

export default TaskItem;
