
import { CalendarDays } from "lucide-react";
const statusStyles = {
    todo: "bg-slate-100 text-slate-600",
    "in-progress": "bg-blue-50 text-blue-600",
    completed: "bg-green-50 text-green-600",
};

const statusLabels = {
    todo: "To Do",
    "in-progress": "In Progress",
    completed: "Completed"
}

const priorityStyles = {
    high: "text-red-600",
    medium: "text-amber-600",
    low: "text-slate-500",
};

function RecentTasks({
    tasks = [],
    title = "Recent Tasks",
    subtitle = "Your latest tasks"
}) {
    const recentTasks = tasks.slice(0, 5)

    return (
        <section className=" w-full rounded-xl border border-gray-300 bg-white p-4 shadow-sm sm:p-6">

            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-900">
                        {title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        {subtitle}
                    </p>
                </div>

                <span className="shrink-0 text-xs text-gray-500 sm:text-sm">
                    {recentTasks.length} tasks
                </span>
            </div>


            <div className="divide-y divide-slate-100">
                {recentTasks.length > 0 ? (

                    recentTasks.map((task) => (
                        <div
                            key={task._id}
                            className="flex flex-col gap-3 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                        >
                            {/* Task information */}
                            <div className="min-w-0 flex-1">
                                <h4 className="truncate text-sm font-medium text-gray-900">
                                    {task.title}
                                </h4>

                                <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <CalendarDays size={13} />
                                        {task.dueDate
                                            ? new Date(task.dueDate).toLocaleDateString(
                                                "en-US", {
                                                month: "short",
                                                day: "2-digit",
                                                year: "numeric"
                                            }
                                            )
                                            : "No due date"
                                        }
                                    </span>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-3">
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[task.status]}`}
                                >
                                    {statusLabels[task.status]}
                                </span>

                                <span className={`text-xs font-semibold ${priorityStyles[task.priority]}`}>
                                    {task.priority}
                                </span>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-8 text-center text-sm text-gray-500">
                        No tasks available
                    </div>
                )}
            </div>
        </section>
    );
};

export default RecentTasks;
