
import { useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";

const sampleTasks = [
    {
        id: 1,
        title: "Prepare project documentation",
        dueDate: "2026-12-03",
        priority: "High",
        status: "Completed",
    },
    {
        id: 2,
        title: "Finish homepage design",
        dueDate: "2026-12-01",
        priority: "Medium",
        status: "Completed",
    },
    {
        id: 3,
        title: "Review weekly tasks",
        dueDate: "",
        priority: "Low",
        status: "Completed",
    },
    {
        id: 4,
        title: "Study React fundamentals",
        dueDate: "2026-12-05",
        priority: "Medium",
        status: "In Progress",
    },
];

const CompletedTasks = () => {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    // Get completed tasks
    const completedTasks = useMemo(() => {
        return sampleTasks.filter(
            (task) => task.status === "Completed"
        );
    }, []);

    // Apply filters
    const filteredTasks = useMemo(() => {
        return completedTasks.filter((task) => {
            const matchSearch = task.title
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchStatus = !status || task.status === status;
            const matchPriority = !priority || task.priority === priority;

            return matchSearch && matchStatus && matchPriority;
        });
    }, [completedTasks, search, status, priority]);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                    <CheckCircle2 size={22} />
                </div>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Completed
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Review all the tasks you have completed.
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
                    Completed Tasks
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

export default CompletedTasks;
