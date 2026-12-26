
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import { Plus, SlidersHorizontal } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";
import { useEffect } from "react";
import { createTask, getTasks } from "../../services/taskService";
import TaskModal from "../../components/tasks/TaskModal";


const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false)

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [creating, setCreating] = useState(false)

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

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                setLoading(true)

                const response = await getTasks()

                setTasks(response.tasks || [])
            } catch (error) {
                console.error("Fetch tasks error:", error)

                toast.error(
                    error.response?.data?.message || "Unable to load tasks."
                )
            } finally {
                setLoading(false)
            }
        }
        fetchTasks()
    }, [])

    const handleCreateTask = async (taskData) => {
        try {
            setCreating(true)

            const response = await createTask(taskData)

            setTasks((previous) => [
                response.task,
                ...previous
            ])

            toast.success(
                response.message || "Task created successfully"
            )

            setIsModalOpen(false)

            return true
        } catch (error) {
            console.error("Create task error:", error)

            toast.error(
                error.response?.data?.message || "Unable to create task"
            )
            return false
        } finally {
            setCreating(false)
        }
    }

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
                    onClick={() => setIsModalOpen(true)}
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
            {loading ? (
                <div className="rounded-xl border border-slate-200 bg-white py-12 text-center">
                    <p className="text-sm font-medium text-slate-500">
                        Loading tasks...
                    </p>
                </div>
            ) : (
                <TaskList tasks={filteredTasks} />
            )}

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleCreateTask}
                loading={creating}
            />
        </div>
    );
};

export default Tasks;
