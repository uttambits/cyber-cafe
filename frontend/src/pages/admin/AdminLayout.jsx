import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../../components/admin/Sidebar";
import { Menu, X } from "lucide-react";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile drawer
  const [collapsed, setCollapsed] = useState(() => {
    // remember the user's choice across reloads
    try {
      return localStorage.getItem("adminSidebarCollapsed") === "true";
    } catch {
      return false;
    }
  });

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("adminSidebarCollapsed", String(next));
      } catch {
        /* ignore storage errors */
      }
      return next;
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface-100">
      {/* Desktop sidebar */}
      <div className="hidden lg:block flex-shrink-0 h-screen overflow-hidden">
        <AdminSidebar collapsed={collapsed} onToggle={toggleCollapsed} />
      </div>

      {/* Mobile drawer (always full width, no collapse) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 top-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="w-64 h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <AdminSidebar mobile onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 h-screen">
        <header className="lg:hidden bg-brand-500 text-white px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-brand-600 transition-colors"
          >
            <Menu size={20} />
          </button>
          <span className="font-bold font-display">Admin Panel</span>
          <div className="w-8" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto overflow-x-hidden animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
