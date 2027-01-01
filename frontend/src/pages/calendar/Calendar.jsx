
import { useEffect, useMemo, useState } from "react";
import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Pencil,
    Trash2,
} from "lucide-react";
import { deleteTask, getTasks, updateTask } from "../../services/taskService";
import toast from "react-hot-toast";
import TaskModal from "../../components/tasks/TaskModal";
import DeleteTaskModal from "../tasks/DeleteTaskModal";


const weekDays = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun",
];

const formatDateKey = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const Calendar = () => {

    const [loading, setLoading] = useState(false)
    const [tasks, setTasks] = useState([])
    const [editingTask, setEditingTask] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [updating, setUpdating] = useState(false)
    const [selectedTask, setSelectedTask] = useState(null)
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
    const [deleting, setDeleting] = useState(false)

    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(
        formatDateKey(new Date())
    );

    useEffect(() => {
        const fetchTask = async () => {
            try {
                setLoading(true)

                const response = await getTasks()

                setTasks(response.tasks || [])
            } catch (error) {
                console.error("Failed to fetch tasks:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchTask()
    }, [])

    const handleEditTask = async (task) => {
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

            toast.success("Task updated successfully")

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

    const handleOpenDeleteModal = async (task) => {
        setSelectedTask(task)
        setIsDeleteModalOpen(true)
    }

    const handleDeleteTask = async () => {
        if (!selectedTask) return

        try {
            setDeleting(true)
            await deleteTask(selectedTask._id)

            setTasks((prevTask) =>
                prevTask.filter((task) => task._id !== selectedTask._id)
            )
            toast.success("Task deleted successfully")

            setIsDeleteModalOpen(false)
            setSelectedTask(null)

            return true
        } catch (error) {
            console.error("Deleted task error:", error)
            toast.error(
                error.response?.data?.message || "Unable to delete task"
            )
            return false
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
            console.error("Toggle task status update error:", error)

            toast.error(
                error.response?.data?.message || "Unable to update task status"
            )
        }
    }


    const today = formatDateKey(new Date());

    // Generate calendar dates
    const calendarDays = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        const firstDay = new Date(year, month, 1);

        // Convert Sunday-first to Monday-first
        const startOffset = (firstDay.getDay() + 6) % 7;

        const startDate = new Date(year, month, 1);
        startDate.setDate(startDate.getDate() - startOffset);

        return Array.from({ length: 42 }, (_, index) => {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + index);

            return {
                date,
                dateKey: formatDateKey(date),
                isCurrentMonth: date.getMonth() === month,
            };
        });
    }, [currentMonth]);

    // Get tasks for selected date
    const selectedTasks = useMemo(() => {
        return tasks.filter(
            (task) =>
                task.dueDate &&
                formatDateKey(new Date(task.dueDate)) === selectedDate
        );
    }, [selectedDate, tasks]);

    // Change month
    const changeMonth = (amount) => {
        setCurrentMonth((previous) => {
            return new Date(
                previous.getFullYear(),
                previous.getMonth() + amount,
                1
            );
        });
    };

    const monthLabel = currentMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });

    const selectedDateLabel = new Date(
        `${selectedDate}T00:00:00`
    ).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <CalendarDays size={22} />
                </div>

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Calendar
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage your schedule and track tasks by date.
                    </p>
                </div>
            </div>

            {/* Calendar */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                {/* Month Navigation */}
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-800">
                        {monthLabel}
                    </h2>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => changeMonth(-1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100"
                            aria-label="Previous month"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <button
                            onClick={() => {
                                const now = new Date();
                                setCurrentMonth(now);
                                setSelectedDate(formatDateKey(now));
                            }}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
                        >
                            Today
                        </button>

                        <button
                            onClick={() => changeMonth(1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100"
                            aria-label="Next month"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Week Days */}
                <div className="grid grid-cols-7 border-b border-slate-200 pb-3">
                    {weekDays.map((day) => (
                        <div
                            key={day}
                            className="text-center text-xs font-semibold text-slate-400 sm:text-sm"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7">
                    {calendarDays.map((item) => {
                        const isToday = item.dateKey === today;
                        const isSelected = item.dateKey === selectedDate;

                        const dayTasks = tasks.filter(
                            (task) => task.dueDate &&
                                formatDateKey(new Date(task.dueDate)) === item.dateKey
                        );

                        return (
                            <button
                                key={item.dateKey}
                                onClick={() => setSelectedDate(item.dateKey)}
                                className={`relative flex min-h-20 flex-col items-center border-b border-slate-100 p-2 transition sm:min-h-28 sm:p-3 ${isSelected
                                    ? "bg-violet-50"
                                    : "hover:bg-slate-50"
                                    }`}
                            >
                                <span
                                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium sm:h-8 sm:w-8 sm:text-sm ${isSelected
                                        ? "bg-violet-600 text-white"
                                        : isToday
                                            ? "border border-violet-500 text-violet-600"
                                            : item.isCurrentMonth
                                                ? "text-slate-700"
                                                : "text-slate-300"
                                        }`}
                                >
                                    {item.date.getDate()}
                                </span>

                                <div className="mt-2 flex flex-wrap justify-center gap-1">
                                    {dayTasks.slice(0, 3).map((task) => (
                                        <span
                                            key={task._id}
                                            className={`h-1.5 w-1.5 rounded-full ${task.status === "completed"
                                                ? "bg-green-500"
                                                : task.priority === "high"
                                                    ? "bg-red-500"
                                                    : task.priority === "medium"
                                                        ? "bg-amber-500"
                                                        : "bg-blue-500"
                                                }`}
                                        />
                                    ))}
                                </div>

                                {dayTasks.length > 0 && (
                                    <span className="mt-1 hidden text-[10px] text-slate-400 sm:block">
                                        {dayTasks.length} tasks
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-500" />
                        High
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-amber-500" />
                        Medium
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-blue-500" />
                        Low
                    </span>
                    <span className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        Completed
                    </span>
                </div>
            </div>

            {/* Selected Date Tasks */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-slate-800">
                        {selectedDateLabel}
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                        {selectedTasks.length} tasks scheduled
                    </p>
                </div>

                {loading ? (
                    <div className="py-10 text-center">
                        <p className="text-sm text-slate-500">
                            Loading tasks ...
                        </p>
                    </div>
                ) : selectedTasks.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center">
                        <CalendarDays
                            size={28}
                            className="mx-auto text-slate-300"
                        />
                        <p className="mt-2 text-sm text-slate-500">
                            No tasks scheduled for this day.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {selectedTasks.map((task) => (
                            <div
                                key={task._id}
                                className="flex flex-col gap-2 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={task.status === "completed"}
                                        onChange={() => handleToggleStatus(task)}
                                        aria-label={`Mark ${task.title} as completed`}
                                        className="h-4 w-4 cursor-pointer rounded accent-violet-600"
                                    />
                                    <h3 className="text-sm font-semibold text-slate-800">
                                        {task.title}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Priority: {task.priority}
                                    </p>
                                </div>

                                <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                    {
                                        task.status === "todo"
                                            ? "To Do"
                                            : task.status === "in-progress"
                                                ? "In Progress"
                                                : "Completed"
                                    }
                                </span>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => handleEditTask(task)}
                                        className="rounded-lg p-2 text-slate-500 transition hover:bg-violet-50 hover:text-violet-600"
                                        aria-label="Edit task"
                                    >
                                        <Pencil size={16} />
                                    </button>

                                    <button
                                        onClick={() => handleOpenDeleteModal(task)}
                                        className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                                        aria-label="Delete task"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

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

export default Calendar;
