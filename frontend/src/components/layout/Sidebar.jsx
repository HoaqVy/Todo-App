
import {
    LayoutDashboard,
    ListTodo,
    CalendarDays,
    Tags,
    FolderKanban,
    UserRound,
    Settings,
    CheckCircle2,
    Clock3,
    AlertCircle,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigationGroups = [
    {
        title: "OVERVIEW",
        items: [
            {
                label: "Dashboard",
                path: "/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },
    {
        title: "TASKS",
        items: [
            { label: "All Tasks", path: "/tasks", icon: ListTodo, end: true },
            { label: "Today", path: "/tasks/today", icon: CalendarDays },
            { label: "Upcoming", path: "/tasks/upcoming", icon: Clock3 },
            { label: "Completed", path: "/tasks/completed", icon: CheckCircle2 },
            { label: "Overdue", path: "/tasks/overdue", icon: AlertCircle },
        ],
    },
    {
        title: "ORGANIZATION",
        items: [
            { label: "Calendar", path: "/calendar", icon: CalendarDays },
            { label: "Categories", path: "/categories", icon: Tags },
            { label: "Projects", path: "/projects", icon: FolderKanban },
        ],
    },
    {
        title: "ACCOUNT",
        items: [
            { label: "Profile", path: "/profile", icon: UserRound },
            { label: "Settings", path: "/settings", icon: Settings },
        ],
    },
];

const Sidebar = () => {
    return (
        <aside className="flex h-full min-h-0 w-full flex-col border-r border-slate-200 bg-white">

            {/* Navigation */}
            <nav className="min-h-0 flex-1 space-y-7 overflow-y-auto px-4 py-6">
                {navigationGroups.map((group) => (
                    <div key={group.title}>

                        <p className="mb-3 px-3 text-[11px] font-semibold tracking-wider text-slate-400">
                            {group.title}
                        </p>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.end}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${isActive
                                                ? "bg-violet-50 text-violet-600"
                                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                            }`
                                        }
                                    >
                                        <Icon size={18} strokeWidth={1.8} />

                                        <span>{item.label}</span>
                                    </NavLink>
                                );
                            })}
                        </div>

                    </div>
                ))}
            </nav>

            {/* User Information */}
            <div className="shrink-0 border-t border-slate-200 p-4">
                <div className="flex items-center gap-3 rounded-lg p-2">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600">
                        A
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">
                            Alex Morgan
                        </p>

                        <p className="truncate text-xs text-slate-400">
                            Personal Account
                        </p>
                    </div>

                </div>
            </div>

        </aside>
    );
};

export default Sidebar;
