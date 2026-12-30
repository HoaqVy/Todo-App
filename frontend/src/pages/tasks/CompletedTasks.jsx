
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2 } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";
import { deleteTask, getTasks, updateTask } from "../../services/taskService";
import toast from "react-hot-toast";
import TaskModal from "../../components/tasks/TaskModal";
import DeleteTaskModal from "./DeleteTaskModal";


const CompletedTasks = () => {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [priority, setPriority] = useState("all");
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTask, setEditingTask] = useState(null)
    const [updating, setUpdating] = useState(false)

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [selectedTask, setSelectedTask] = useState(null)
    const [deleting, setDeleting] = useState(false)


    useEffect(() => {
        const fetchTasks = async () => {
            try {
                setLoading(true)

                const response = await getTasks()

                setTasks(response.tasks || [])
            } catch (error) {
                console.error("Fetch completed tasks error:", error)

                toast.error(
                    error.response?.data?.message || "Unable to load completed tasks"
                )
            } finally {
                setLoading(false)
            }
        }
        fetchTasks()
    }, [])

    const handleEditTask = (task) => {
        setEditingTask(task)
        setIsModalOpen(true)
    }

    const handleUpdateTask = async (taskData) => {
        try {
            setUpdating(true)

            const response = await updateTask(editingTask._id, taskData)

            setTasks((prevTask) =>
                prevTask.map((task) =>
                    task._id === editingTask._id ? response.task : task
                )
            )

            toast.success("Tasks updated successfully")

            setIsModalOpen(false)
            setEditingTask(null)

            return true
        } catch (error) {
            console.error("Update task error:", error)

            toast.error(
                error.response?.data?.message || "Unable to update task."
            )

            return false
        } finally {
            setUpdating(false)
        }
    }

    const handleOpenDeleteModal = (task) => {
        setSelectedTask(task)
        setIsDeleteModalOpen(true)
    }

    const handleDeleteTask = async () => {
        if (!selectedTask) return

        try {
            setDeleting(true)
            await deleteTask(selectedTask._id)

            setTasks((prevTask) =>
                prevTask.filter((task) => task._id !== selectedTask._id))

            toast.success("Task deleted successfully")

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

    const handleToggleStatus = async (task) => {
        const newStatus = task.status === "completed" ? "todo" : "completed"

        try {
            const response = await updateTask(task._id, {
                status: newStatus
            })

            setTasks((prevTask) =>
                prevTask.map((item) =>
                    item._id === task._id ? response.task : item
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

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    )

    // Apply filters
    const filteredTasks = useMemo(() => {
        return completedTasks.filter((task) => {
            const matchSearch = task.title
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchStatus = status === "all" || task.status === status;
            const matchPriority = priority === "all" || task.priority === priority;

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
            {
                loading ? (
                    <div className="py-10 text-center text-slate-500">
                        Loading completed tasks ...
                    </div>
                ) : (
                    <TaskList
                        tasks={filteredTasks}
                        onEdit={handleEditTask}
                        onDelete={handleOpenDeleteModal}
                        onToggleStatus={handleToggleStatus}
                    />
                )
            }

            <TaskModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false)
                    setEditingTask(null)
                }}
                onSubmit={handleUpdateTask}
                loading={updating}
                editingTask={editingTask}
            />

            <DeleteTaskModal
                isOpen={isDeleteModalOpen}
                onClose={() => {
                    setIsDeleteModalOpen(false)
                    setSelectedTask(null)
                }}
                onConfirm={handleDeleteTask}
                loading={deleting}
            />
        </div>
    );
};

export default CompletedTasks;
