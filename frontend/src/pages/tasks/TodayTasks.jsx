
import { useMemo, useState } from "react";
import { CalendarDays } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";

const sampleTasks = [
    {
        id: 1,
        title: "Complete portfolio website",
        dueDate: "2026-12-03",
        priority: "High",
        status: "In Progress",
    },
    {
        id: 2,
        title: "Study React and Tailwind CSS",
        dueDate: "2026-12-03",
        priority: "Medium",
        status: "Todo",
    },
    {
        id: 3,
        title: "Prepare project documentation",
        dueDate: "2026-12-03",
        priority: "Low",
        status: "Completed",
    },
    {
        id: 4,
        title: "Review weekly tasks",
        dueDate: "2026-12-05",
        priority: "Medium",
        status: "Todo",
    },
];

const TodayTasks = () => {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toLocaleDateString("en-CA");

    // Get today's tasks
    const todayTasks = useMemo(() => {
        return sampleTasks.filter(
            (task) =>
                task.dueDate === today &&
                task.status !== "Completed"
        );
    }, [today]);

    // Apply filters
    const filteredTasks = useMemo(() => {
        return todayTasks.filter((task) => {
            const matchSearch = task.title
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchStatus = !status || task.status === status;
            const matchPriority = !priority || task.priority === priority;

            return matchSearch && matchStatus && matchPriority;
        });
    }, [todayTasks, search, status, priority]);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                        <CalendarDays size={22} />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Today
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Manage your tasks scheduled for today.
                        </p>
                    </div>
                </div>

                <p className="mt-4 text-sm text-slate-400">
                    {today}
                </p>
            </div>

            {/* Filters */}
            <TaskFilters
                search={search}
                setSearch={setSearch}
                status={status}
                setStatus={setStatus}
                priority={priority}
                setPriority={setPriority}
            />

            {/* Task Count */}
            <div>
                <h2 className="font-semibold text-slate-800">
                    Today's Tasks
                </h2>

                <p className="text-xs text-slate-400">
                    {filteredTasks.length} tasks found
                </p>
            </div>

            {/* Task List */}
            <TaskList tasks={filteredTasks} />
        </div>
    );
};

export default TodayTasks;
