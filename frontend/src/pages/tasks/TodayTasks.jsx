
import { useEffect, useMemo, useState } from "react";
import { CalendarDays } from "lucide-react";

import TaskFilters from "../../components/tasks/TaskFilters";
import TaskList from "../../components/tasks/TaskList";
import { deleteTask, getTasks, updateTask } from "../../services/taskService";
import toast from "react-hot-toast";
import TaskModal from "../../components/tasks/TaskModal";
import DeleteTaskModal from "./DeleteTaskModal";


const TodayTasks = () => {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");
    const [priority, setPriority] = useState("");
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const [editingTask, setEditingTask] = useState(null)
    const [updating, setUpdating] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [selectedTask, setSelectedTask] = useState(null)


    useEffect(() => {
        const fetchTasks = async () => {
            try {
                setLoading(true)

                const response = await getTasks()

                setTasks(response.tasks || [])
            } catch (error) {
                console.error("Fetch today tasks error", error)

                toast.error(
                    error.response?.data?.message || "Unable to load today's tasks"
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

            setTasks((previous) =>
                previous.map((task) =>
                    task._id === editingTask._id
                        ? response.task
                        : task
                ))
            toast.success(
                response.message || "Task update successfully"
            )
            setEditingTask(null)
            setIsModalOpen(false)

            return true
        } catch (error) {
            console.error("Update today task error:", error)

            toast.error(
                error.response?.data?.message || "Unable to update task"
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

    const handleDeleteTask = async (task) => {
        if (!task || deleting) return

        try {
            setDeleting(true)

            const response = await deleteTask(task._id)

            setTasks((previous) =>
                previous.filter((item) => item._id !== task._id)
            )

            toast.success(
                response.message || "Task deleted succesfully"
            )

            setIsDeleteModalOpen(false)
            setSelectedTask(null)
        } catch (error) {
            console.error("Delete today task error: ", error)

            toast.error(
                error.response?.data?.message || "Unable to delet task"
            )
        } finally {
            setDeleting(false)
        }
    }

    const handleToggleStatus = async (task) => {
        try {
            const newStatus = task.status === "completed" ? "todo" : "completed"

            const response = await updateTask(task._id, {
                status: newStatus
            })

            setTasks((previous) =>
                previous.map((item) =>
                    item._id === task._id ? response.task : item
                )
            )
            toast.success("Task status updated successfully")
        } catch (error) {
            console.error("Toggle today task status error:", error)

            toast.error(
                error.response?.data?.message || "Unable to update task status"
            )
        }
    }

    // Get today's date 
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const todayTimestamp = today.getTime()

    // Get today tasks
    const todayTasks = tasks.filter((task) => {
        if (!task.dueDate || task.status === "completed") {
            return false;
        }

        const dueDate = new Date(task.dueDate);
        dueDate.setHours(0, 0, 0, 0);

        return dueDate.getTime() === todayTimestamp;
    });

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
                    {today.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    })}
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
            {loading ? (
                <div className="py-10 text-center text-slate-500">
                    Loading today tasks...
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
                onConfirm={() => handleDeleteTask(selectedTask)}
                loading={deleting}
            />
        </div>
    );
};

export default TodayTasks;
