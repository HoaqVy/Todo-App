
import {
    CircleCheck,
    Clock3,
    AlertCircle,
    Plus,
    ClipboardList
} from "lucide-react";


import { useState } from "react";

import StatCard from "../../components/dashboard/StatCard";
import ProgressOverview from "../../components/dashboard/ProgressOverview";
import RecentTasks from "../../components/dashboard/RecentTasks";

function Dashboard() {
    const [showTaskModal, setShowTaskModal] = useState(false);

    const statistics = [
        {
            title: "Total Tasks",
            value: 24,
            icon: ClipboardList,
            description: "All tasks",
            iconColor: "bg-violet-50 text-violet-600",
        },
        {
            title: "Completed",
            value: 12,
            description: "Successfully completed % of total tasks",
            icon: CircleCheck,
            iconColor: "bg-green-50 text-green-600",
        },
        {
            title: "In Progress",
            value: 8,
            description: "Currently working on",
            icon: Clock3,
            iconColor: "bg-blue-50 text-blue-600",
        },
        {
            title: "Overdue",
            value: 4,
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
                        Good morning, Alex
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
                {statistics.map((item) => (
                    <StatCard key={item.title} {...item} />
                ))}
            </section>

            {/* Progress Overview */}
            <div className="mt-6">

                <ProgressOverview />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 sm:grid-cols-2">
                <RecentTasks />

            </div>
            {/* Recent Tasks */}

            {/* Temporary Modal Placeholder */}
            {showTaskModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                        <h2 className="text-lg font-semibold text-slate-900">
                            Add New Task
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Task creation form will be implemented in the Task Management phase.
                        </p>

                        <button
                            type="button"
                            onClick={() => setShowTaskModal(false)}
                            className="mt-5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Dashboard;
