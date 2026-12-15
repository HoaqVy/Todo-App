
import { Outlet } from "react-router-dom";

const AuthLayout = () => {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-violet-600">
                        Todo App
                    </h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Organize your tasks. Achieve your goals.
                    </p>
                </div>

                {/* Authentication Content */}
                <Outlet />

                {/* Footer */}
                <p className="mt-6 text-center text-xs text-slate-400">
                    © 2026 Todo App. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default AuthLayout;
