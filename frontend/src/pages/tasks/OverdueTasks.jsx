
import { useMemo, useState } from "react";
import { AlertCircle } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";

const sampleTasks = [
    {
        id: 1,
        title: "Submit project proposal",
        dueDate: "2026-12-01",
        priority: "High",
        status: "Todo",
    },
    {
        id: 2,
        title: "Complete UI design",
        dueDate: "2026-12-02",
        priority: "Medium",
        status: "In Progress",
    },
    {
        id: 3,
        title: "Prepare project documentation",
        dueDate: "2026-12-02",
        priority: "Low",
        status: "Completed",
    },
    {
        id: 4,
        title: "Study React fundamentals",
        dueDate: "2026-12-05",
        priority: "Medium",
        status: "Todo",
    },
];

const OverdueTasks = () => {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    // Get today's date
    const today = new Date().toLocaleDateString("en-CA");

    // Get overdue tasks
    const overdueTasks = useMemo(() => {
        return sampleTasks.filter(
            (task) =>
                task.dueDate &&
                task.dueDate < today &&
                task.status !== "Completed"
        );
    }, [today]);

    // Apply filters
    const filteredTasks = useMemo(() => {
        return overdueTasks.filter((task) => {
            const matchSearch = task.title
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchStatus = !status || task.status === status;
            const matchPriority = !priority || task.priority === priority;

            return matchSearch && matchStatus && matchPriority;
        });
    }, [overdueTasks, search, status, priority]);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-600">
                    <AlertCircle size={22} />
                </div>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Overdue
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Review tasks that have passed their due dates.
                    </p>
                </div>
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
                    Overdue Tasks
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

export default OverdueTasks;
