import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { createTask, getTasks } from "../../services/taskService";
import {
    CircleCheck,
    Clock3,
    AlertCircle,
    Plus,
    ClipboardList
} from "lucide-react";



import StatCard from "../../components/dashboard/StatCard";
import ProgressOverview from "../../components/dashboard/ProgressOverview";
import RecentTasks from "../../components/dashboard/RecentTasks";
import TaskModal from "../../components/tasks/TaskModal";
import { useAuth } from "../../context/AuthContext";

function Dashboard() {

    const { user } = useAuth()

    const [showTaskModal, setShowTaskModal] = useState(false);
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(false)
    const [creating, setCreating] = useState(false)

    useEffect(() => {
        const fetchTasks = async () => {

            try {
                setLoading(true)

                const response = await getTasks()

                setTasks(response.tasks || [])
            } catch (error) {
                console.error("Fetch dashboard tasks error: ", error)

                toast.error(
                    error.response?.data?.message || "Unable to load dashboard tasks."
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

            setShowTaskModal(false)
        } catch (error) {
            console.error("Create dashboard task error:", error)

            toast.error(
                error.response?.data?.message || "Unable to create task"
            )
        } finally {
            setCreating(false)
        }
    }

    const totalTasks = tasks.length

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length

    const inProgressTasks = tasks.filter(
        (task) => task.status === "in-progress"
    ).length

    const pendingTasks = tasks.filter(
        (task) => task.status === "todo"
    ).length

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const overdueTasks = tasks.filter((task) => {
        if (!task.dueDate || task.status === "completed") {
            return false
        }

        const dueDate = new Date(task.dueDate)
        dueDate.setHours(0, 0, 0, 0)

        return dueDate < today
    }).length

    const completionRate = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0

    const statistics = [
        {
            title: "Total Tasks",
            value: totalTasks,
            icon: ClipboardList,
            description: "All tasks",
            iconColor: "bg-violet-50 text-violet-600",
        },
        {
            title: "Completed",
            value: completedTasks,
            description: `${completionRate}% of total tasks completed`,
            icon: CircleCheck,
            iconColor: "bg-green-50 text-green-600",
        },
        {
            title: "In Progress",
            value: inProgressTasks,
            description: "Currently working on",
            icon: Clock3,
            iconColor: "bg-blue-50 text-blue-600",
        },
        {
            title: "Overdue",
            value: overdueTasks,
            description: "Tasks past due date",
            icon: AlertCircle,
            iconColor: "bg-red-50 text-red-600",
        },
    ];

    return (
        <div className="space-y-8 mt-6">

            {/* Welcome Header */}
            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Good morning, {user.name || "There"}
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Here's what's happening with your tasks today.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowTaskModal(true)}
                    className=" inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium bg-black hover:bg-gray-800 text-white duration-200 transitionactive:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 "
                >
                    <Plus size={18} />
                    Add Task
                </button>
            </section>

            {/* Statistics */}
            <section className=" grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {loading ? (
                    Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="h-32 animate-pulse rounded-xl bg-slate-100"
                        />
                    ))
                ) : (
                    statistics.map((item) => (
                        <StatCard key={item.title} {...item} />
                    ))
                )}
            </section>

            {/* Progress Overview */}
            <div className="mt-6">

                <ProgressOverview
                    completedTasks={completedTasks}
                    inProgressTasks={inProgressTasks}
                    pendingTasks={pendingTasks}
                    completionRate={completionRate}
                />
            </div>
            {/* Recent Tasks */}

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 sm:grid-cols-2">
                <RecentTasks tasks={tasks} />

            </div>

            {/* Create Task Modal */}
            <TaskModal
                isOpen={showTaskModal}
                onClose={() => setShowTaskModal(false)}
                onSubmit={handleCreateTask}
                loading={creating}
            />
        </div>
    );
};

export default Dashboard;
