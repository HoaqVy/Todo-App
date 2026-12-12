
import { useMemo, useState } from "react";
import { Plus, SlidersHorizontal } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";

const sampleTasks = [
    {
        id: 1,
        title: "Complete portfolio website",
        dueDate: "Dec 05, 2026",
        priority: "High",
        status: "In Progress",
    },
    {
        id: 2,
        title: "Study React and Tailwind CSS",
        dueDate: "Dec 06, 2026",
        priority: "Medium",
        status: "Todo",
    },
    {
        id: 3,
        title: "Prepare project documentation",
        dueDate: "Dec 07, 2026",
        priority: "Low",
        status: "Completed",
    },
    {
        id: 4,
        title: "Review weekly tasks",
        dueDate: "",
        priority: "Medium",
        status: "Todo",
    },
];

const Tasks = () => {
    const [tasks] = useState(sampleTasks);

    // Filter states
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    // Filter tasks
    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchSearch = task.title
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchStatus =
                !status || task.status === status;

            const matchPriority =
                !priority || task.priority === priority;

            return matchSearch && matchStatus && matchPriority;
        });
    }, [tasks, search, status, priority]);

    // Clear filters
    const handleClearFilters = () => {
        setSearch("");
        setStatus("");
        setPriority("");
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        All Tasks
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage and organize all your tasks in one place.
                    </p>
                </div>

                <button
                    type="button"
                    className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700"
                >
                    <Plus size={18} />
                    Add Task
                </button>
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

            {/* Task List Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="font-semibold text-slate-800">
                        Task List
                    </h2>

                    <p className="text-xs text-slate-400">
                        {filteredTasks.length} tasks found
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleClearFilters}
                    className="flex items-center gap-2 text-sm text-slate-500 transition hover:text-violet-600"
                >
                    <SlidersHorizontal size={16} />
                    Clear filters
                </button>
            </div>

            {/* Task List */}
            <TaskList tasks={filteredTasks} />

        </div>
    );
};

export default Tasks;
