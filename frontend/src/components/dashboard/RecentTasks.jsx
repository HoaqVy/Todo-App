
import { CalendarDays } from "lucide-react";
const recentTasks = [
    {
        id: 1,
        title: "Complete portfolio website",
        subtitle: "Personal",
        date: "Dec 05, 2026",
        status: "In Progress",
        priority: "High",
    },
    {
        id: 2,
        title: "Study React and Tailwind CSS",
        subtitle: "Learning",
        date: "Dec 06, 2026",
        status: "To Do",
        priority: "Medium",
    },
    {
        id: 3,
        title: "Prepare project documentation",
        subtitle: "Work",
        date: "Dec 07, 2026",
        status: "Completed",
        priority: "Low",
    },
];

const statusStyles = {
    "To Do": "bg-slate-100 text-slate-600",
    "In Progress": "bg-blue-50 text-blue-600",
    "Completed": "bg-green-50 text-green-600",
};

const priorityStyles = {
    High: "text-red-600",
    Medium: "text-amber-600",
    Low: "text-slate-500",
};

function RecentTasks({
    tasks = [],
    title = "Recent Tasks",
    subtitle = "Your latest tasks"
}) {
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
                    {tasks.length} tasks
                </span>
            </div>


            <div className="divide-y divide-slate-100">
                {recentTasks.map((task) => (
                    <div
                        key={task.id}
                        className="flex flex-col gap-3 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
                    >
                        {/* Task information */}
                        <div className="min-w-0 flex-1">
                            <h4 className="truncate text-sm font-medium text-gray-900">
                                {task.title}
                            </h4>

                            <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
                                <span>{task.subtitle}</span>
                                <span>•</span>

                                <span className="flex items-center gap-1 text-red-500">
                                    <CalendarDays size={13} />
                                    {task.date}
                                </span>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[task.status]}`}>
                                {task.status}
                            </span>

                            <span className={`text-xs font-semibold ${priorityStyles[task.priority]}`}>
                                {task.priority}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default RecentTasks;
