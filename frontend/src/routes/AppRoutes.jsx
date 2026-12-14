
import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/dashboard/Dashboard";
import Tasks from "../pages/tasks/Tasks";
import TodayTasks from "../pages/tasks/TodayTasks";
import UpcomingTasks from "../pages/tasks/UpcomingTasks";
import CompletedTasks from "../pages/tasks/CompletedTasks";
import OverdueTasks from "../pages/tasks/OverdueTasks";
import Calendar from "../pages/calendar/Calendar";
import Categories from "../pages/categories/Categories";
import Projects from "../pages/projects/Projects";
import Profile from "../pages/profile/Profile";
import Settings from "../pages/settings/Settings";
import VerifyEmail from "../pages/auth/VerifyEmail";

const AppRoutes = () => {
    return (
        <Routes>
            {/* Main Application */}
            <Route element={<MainLayout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/tasks" element={<Tasks />} />
                <Route path="/tasks/today" element={<TodayTasks />} />
                <Route path="/tasks/upcoming" element={<UpcomingTasks />} />
                <Route path="/tasks/completed" element={<CompletedTasks />} />
                <Route path="/tasks/overdue" element={<OverdueTasks />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/projects" element={<Projects />} />

                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/settings/change-password" element={<div>Change Password Page</div>} />
            </Route>

            {/* Authentication - separate layout */}
            <Route path="/login" element={<div>Login Page</div>} />
            <Route path="/register" element={<div>Register Page</div>} />
            <Route path="/forgot-password" element={<div>Forgot Password Page</div>} />
            <Route path="/verify-otp" element={<div>Verify OTP Page</div>} />
            <Route path="/reset-password" element={<div>Reset Password Page</div>} />
            <Route path="/verify-email" element={<VerifyEmail />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
};

export default AppRoutes;
