
import { Search } from "lucide-react";

const TaskFilters = ({
    search,
    setSearch,
    status,
    setStatus,
    priority,
    setPriority,
}) => {
    return (
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
            {/* Search */}
            <div className="relative">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="text"
                    aria-label="Search tasks by title"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search tasks..."
                    className="h-10 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
            </div>

            {/* Status Filter */}
            <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-violet-500"
            >
                <option value="">All Statuses</option>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
            </select>

            {/* Priority Filter */}
            <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm focus:border-violet-500"
            >
                <option value="">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>
        </div>
    );
};

export default TaskFilters;
