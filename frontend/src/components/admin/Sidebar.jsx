import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  CalendarDays,
  MessageSquare,
  LogOut,
  Wifi,
  ChevronRight,
  Bell,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

const nav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/services", label: "Services", icon: Briefcase },
  { to: "/admin/requests", label: "Requests", icon: FileText },
  { to: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { to: "/admin/contacts", label: "Messages", icon: MessageSquare },
  { to: "/admin/updates", label: "Daily Updates", icon: Bell },
];

export default function AdminSidebar({
  mobile = false,
  onClose,
  collapsed = false,
  onToggle,
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // The mobile drawer is always full width; collapse only applies on desktop
  const isCollapsed = collapsed && !mobile;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const widthClass = mobile ? "w-full" : isCollapsed ? "w-[70px]" : "w-60";

  return (
    <aside
      className={`${widthClass} h-full max-h-screen flex flex-col transition-[width] duration-300 ease-in-out overflow-hidden py-2 pl-2`}
    >
      <div className="w-full flex-1 min-h-0 bg-brand-600 flex flex-col rounded-xl overflow-hidden">
        {/* Toggle */}
        <div
          className={`flex items-center border-b border-surface-300 py-3 ${
            isCollapsed ? "flex-col gap-3 px-3" : "gap-3 px-4"
          }`}
        >
          {/* Toggle button (desktop only) */}
          {!mobile && (
            <button
              onClick={onToggle}
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              aria-expanded={!isCollapsed}
              className="p-2.5 rounded-lg text-surface-50 hover:bg-brand-700 transition-colors flex-shrink-0"
            >
              {isCollapsed ? (
                <PanelLeftOpen size={20} />
              ) : (
                <PanelLeftClose size={20} />
              )}
            </button>
          )}
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-surface-50 font-display text-md truncate">
                Admin Panel
              </p>
            </div>
          )}
        </div>

        {/* Logo */}
        <div
          className={`flex items-center border-b border-surface-300 py-4 ${
            isCollapsed ? "flex-col gap-3 px-3" : "gap-3 px-4"
          }`}
        >
          <Link
            to="/"
            title="Home"
            className="flex items-center gap-2.5 group "
          >
            <div className="w-8 h-8 bg-brand-700 rounded-lg flex items-center justify-center">
              <Wifi size={18} className="text-white" />
            </div>
          </Link>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-white font-display text-sm truncate">
                Shaurya eServices
              </p>
              <p className="text-xs text-surface-200 truncate">
                Management Panel
              </p>
            </div>
          )}
        </div>

        {/* User */}
        {/* <div className="py-3 px-3 border-b border-surface-300">
          <div
            className={`flex items-center gap-2.5 py-2 rounded-xl ${
              isCollapsed ? "justify-center px-0" : "bg-brand-400 px-2"
            }`}
            title={isCollapsed ? user?.full_name : undefined}
          >
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-surface-50 font-bold text-sm">
                {user?.full_name?.[0]?.toUpperCase()}
              </span>
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <p className="text-orange-500 font-semibold text-xs truncate">
                  Welcome, {user?.full_name}
                </p>
                <p className="text-surface-50 text-xs truncate">
                  {user?.email}
                </p>
              </div>
            )}
          </div>
        </div> */}

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto overflow-x-hidden">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              title={isCollapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isCollapsed ? "justify-center px-0" : "px-3"
                } ${
                  isActive
                    ? "bg-brand-50 text-brand-600 shadow-brand"
                    : "text-surface-50 hover:bg-brand-700"
                }`
              }
            >
              <Icon size={isCollapsed ? 20 : 16} className="flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="truncate">{label}</span>
                  <ChevronRight size={16} className="ml-auto opacity-40" />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        {/* <div className="px-4 py-3 mb-3 border-b border-surface-300"></div> */}
        {/* <div className="px-3 py-3 border-t border-surface-300">
          <button
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
            className={`flex items-center gap-3 py-2.5 rounded-xl text-sm font-medium text-surface-200 hover:text-accent-330 hover:bg-accent-330/15 transition-all w-full ${
              isCollapsed ? "justify-center px-0" : "px-3"
            }`}
          >
            <LogOut size={isCollapsed ? 20 : 16} className="flex-shrink-0" />
            {!isCollapsed && "Logout"}
          </button>
        </div> */}
        {/* User */}
        <div className="py-3 px-3 border-t border-surface-300">
          <div
            className={`flex items-center gap-2.5 py-2 rounded-xl ${
              isCollapsed ? "justify-center px-0" : "bg-brand-400 px-2"
            }`}
            title={isCollapsed ? user?.full_name : `${user?.email}`}
          >
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-surface-50 font-bold text-sm">
                {user?.full_name?.[0]?.toUpperCase()}
              </span>
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <p className="text-orange-500 font-semibold text-xs truncate">
                  Welcome, {user?.full_name}
                </p>
                <p className="text-surface-50 text-xs truncate">
                  {user?.email}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
