
import { useMemo, useState } from "react";
import toast from "react-hot-toast";

import { Plus, SlidersHorizontal } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";
import { useEffect } from "react";
import { createTask, deleteTask, getTasks, updateTask } from "../../services/taskService";
import TaskModal from "../../components/tasks/TaskModal";
import DeleteTaskModal from "./DeleteTaskModal";


const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false)

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [creating, setCreating] = useState(false)

    const [editingTask, setEditingTask] = useState(null)
    const [updating, setUpdating] = useState(false)

    const [deleting, setDeleting] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [selectedTask, setSelectedTask] = useState(null)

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

    const handleEditTask = (task) => {
        setEditingTask(task)
        setIsModalOpen(true)
    }

    const handleUpdateTask = async (taskData) => {
        try {
            setUpdating(true)

            const response = await updateTask(editingTask._id, taskData)

            setTasks((previous) => previous.map((task) =>
                task._id === editingTask._id
                    ? response.task
                    : task
            ))

            toast.success(response.message || "Task updated successfully")

            setIsModalOpen(false)
            setEditingTask(null)

            return true
        } catch (error) {
            console.error("Update task error:", error)

            toast.error(
                error.response?.data?.message || "Unable to update task"
            )

            return false
        } finally {
            setUpdating(false)
        }
    }

    const handleDeleteTask = async (task) => {
        if (!task || deleting) return;
        try {
            setDeleting(true)

            const response = await deleteTask(task._id)

            setTasks((previous) =>
                previous.filter((item) => item._id !== task._id)
            );

            toast.success(response.message || "Task deleted successfully")

            setIsDeleteModalOpen(false)
            setSelectedTask(null)

        } catch (error) {
            console.error("Delete task error:", error)

            toast.error(
                error.response?.data?.message || "Unable to delete task"
            )
        } finally {
            setDeleting(false)
        }
    }

    const handleOpenDeleteModal = (task) => {
        setSelectedTask(task)
        setIsDeleteModalOpen(true)
    }

    const handleToggleStatus = async (task) => {
        try {
            const newStatus =
                task.status === "completed" ? "todo" : "completed"

            const response = await updateTask(task._id, {
                status: newStatus
            })

            setTasks((previous) =>
                previous.map((item) =>
                    item._id === task._id
                        ? response.task
                        : item
                )
            )

            toast.success("Task status updated successfully")
        } catch (error) {
            console.error("Toggle task status error:", error)

            toast.error(
                error.response?.data?.message || "Unable to update task status"
            )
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
                    onClick={() => {
                        setIsModalOpen(true)
                        setEditingTask(null)
                    }}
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
                <TaskList
                    tasks={filteredTasks}
                    onEdit={handleEditTask}
                    onDelete={handleOpenDeleteModal}
                    onToggleStatus={handleToggleStatus}
                />
            )}

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false)
                    setEditingTask(null)
                }}
                onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                loading={creating || updating}
                editingTask={editingTask}
            />

            <DeleteTaskModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false)
                    setSelectedTask(null)
                }}
                onConfirm={() => handleDeleteTask(selectedTask)}
                loading={deleting}
            />
        </div>
    );
};

export default Tasks;
