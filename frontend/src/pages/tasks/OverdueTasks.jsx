
import { useMemo, useState } from "react";
import { AlertCircle } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";


const OverdueTasks = () => {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");

    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTask, setEditingTask] = useState(null)
    const [updating, setUpdating] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [selectedTask, setSelectedTask] = useState(false)
    const [deleting, setDeleting] = useState(false)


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
