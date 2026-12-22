
import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedRoute from "./ProtectedRoute";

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
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyOTP from "../pages/auth/VerifyOTP";
import ResetPassword from "../pages/auth/ResetPassword";

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Authentication Routes */}
            <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/verify-otp" element={<VerifyOTP />} />
                <Route path="/reset-password" element={<ResetPassword />} />
            </Route>

            {/* Email Verification */}
            <Route path="/verify-email" element={<VerifyEmail />} />

            {/* Protected Application Routes */}
            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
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
                    <Route
                        path="/settings/change-password"
                        element={<div>Change Password Page</div>}
                    />
                </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
};

export default AppRoutes;
