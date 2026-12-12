
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";

const MainLayout = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">

            {/* Header */}
            <Header />

            {/* Main Application */}
            <div className="relative flex min-h-0 flex-1">

                {/* Desktop Sidebar */}
                <div className="hidden w-60 shrink-0 lg:block">
                    <Sidebar />
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                    className="fixed bottom-5 left-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg transition hover:bg-violet-700 lg:hidden"
                >
                    {isMobileMenuOpen ? (
                        <X size={22} />
                    ) : (
                        <Menu size={22} />
                    )}
                </button>

                {/* Mobile Sidebar Overlay */}
                {isMobileMenuOpen && (
                    <div
                        className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />
                )}

                {/* Mobile Sidebar */}
                <div
                    className={`fixed bottom-0 left-0 top-18 z-40 w-64 bg-white shadow-xl transition-transform duration-300 lg:hidden ${isMobileMenuOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                        }`}
                >
                    <div onClick={() => setIsMobileMenuOpen(false)}>
                        <Sidebar />
                    </div>
                </div>

                {/* Main Content */}
                <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default MainLayout;
