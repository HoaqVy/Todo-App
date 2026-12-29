
import { CheckCircle2, Clock3, CircleDashed } from "lucide-react";

const ProgressOverview = ({
    completedTasks,
    inProgressTasks,
    pendingTasks,
    completionRate
}) => {
    const progress = Math.min(100, Math.max(0, completionRate || 0));

    const progressItems = [
        {
            label: "Completed",
            value: completedTasks,
            icon: CheckCircle2,
            color: "bg-emerald-500",
            textColor: "text-emerald-500",
        },
        {
            label: "In Progress",
            value: inProgressTasks,
            icon: Clock3,
            color: "bg-blue-500",
            textColor: "text-blue-500",
        },
        {
            label: "To Do",
            value: pendingTasks,
            icon: CircleDashed,
            color: "bg-amber-500",
            textColor: "text-amber-500",
        },
    ];

    return (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-base font-semibold text-slate-900">
                        Progress Overview
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                        Track your task completion
                    </p>
                </div>

                <span className="text-2xl font-bold text-violet-600">
                    {progress}%
                </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                    className="h-full rounded-full bg-violet-500 transition-all"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Progress Details */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {progressItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div key={item.label} className="flex items-center gap-3">
                            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${item.color} bg-opacity-10`}>
                                <Icon size={18} className={item.textColor} />
                            </div>

                            <div>
                                <p className="text-xs text-slate-400">
                                    {item.label}
                                </p>

                                <p className="text-lg font-semibold text-slate-800">
                                    {item.value}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

        </section>
    );
};

export default ProgressOverview;
