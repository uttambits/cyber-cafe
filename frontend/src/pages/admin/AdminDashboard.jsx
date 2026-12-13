import { adminAPI } from "../../api";
import { useFetch } from "../../hooks/useFetch";
import StatCard from "../../components/admin/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { formatCurrency, formatDateTime } from "../../utils/helpers";
import ActivityAreaChart from "../../components/admin/ActivityAreaChart";
import {
  Users,
  FileText,
  CalendarDays,
  IndianRupee,
  Clock,
  CheckCircle,
  MessageSquare,
  TrendingUp,
  RefreshCw,
} from "lucide-react";

const GRADIENTS = [
  ["#5eef93", "#016927"], // green
  ["#73d7f3", "#03698b"], // aqua
  ["#fcd34d", "#a26803"], // yellow
  ["#fb9393", "#9b0404"], // red
  ["#ad7dfa", "#6e02a8"], // purple
  ["#b2b5b9", "#565b66"], // gray
  ["#fc844d", "#a23503"], // orang
  ["#7db7fa", "#0241a8"], // blue
];

export default function AdminDashboard() {
  const { data, loading, refetch } = useFetch(
    () => adminAPI.getDashboard(),
    [],
  );
  if (loading) return <LoadingSpinner size="lg" className="min-h-[60vh]" />;
  if (!data) return null;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-600 font-display">
            Dashboard
          </h1>
          <p className="text-regular mt-0.5">
            Welcome back — here's what's happening today
          </p>
        </div>
        <button onClick={refetch} className="btn-secondary text-sm py-2 px-3">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={data.users.total}
          icon={Users}
          color="brand"
          trend={data.users.trend}
          subtitle={`+${data.users.new_this_week} this week`}
        />
        <StatCard
          title="Total Requests"
          value={data.requests.total}
          icon={FileText}
          color="purple"
          trend={data.requests.trend}
          subtitle={`+${data.requests.this_month} this month`}
        />
        <StatCard
          title="Upcoming Bookings"
          value={data.bookings.upcoming}
          icon={CalendarDays}
          color="orange"
          trend={data.bookings.trend}
          subtitle={`+${data.bookings.this_month} this month`}
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(data.revenue.total)}
          icon={IndianRupee}
          color="green"
          trend={data.revenue.trend}
          subtitle="Requests + Bookings"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {
            label: "Pending",
            value: data.requests.pending,
            icon: Clock,
            color: "bg-amber-50 text-amber-500",
          },
          {
            label: "Processing",
            value: data.requests.processing,
            icon: TrendingUp,
            color: "bg-blue-50 text-blue-500",
          },
          {
            label: "Completed",
            value: data.requests.completed,
            icon: CheckCircle,
            color: "bg-green-50 text-green-500",
          },
          {
            label: "Unread Messages",
            value: data.unread_contacts,
            icon: MessageSquare,
            color: "bg-pink-50 text-pink-500",
          },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
            >
              <Icon size={18} />
            </div>
            <div>
              <p className="text-xl font-semibold text-surface-900 font-display">
                {value}
              </p>
              <p className="text-small">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <ActivityAreaChart data={data} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-heading mb-4">Top Services</h2>
          {data.service_popularity.length === 0 ? (
            <p className="text-light">No data yet</p>
          ) : (
            <div className="space-y-3">
              {data.service_popularity.map(({ name, count }, i) => (
                <div
                  key={name}
                  className="flex flex-col p-3 bg-surface-50 rounded-xl"
                >
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-surface-600 text-sm truncate">{name}</span>
                    <span className="font-medium text-surface-600 text-sm truncate">{count}</span>
                  </div>
                  <div className="h-2 bg-surface-100 rounded-full overflow-hidden">
                    <div
                      key={i}
                      className="h-full  rounded-full transition-all"
                      style={{
                        background: `linear-gradient(to right, ${
                          GRADIENTS[i % GRADIENTS.length][0]
                        }, ${GRADIENTS[i % GRADIENTS.length][1]})`,
                        width: `${(count / (data.service_popularity?.[0]?.count || 1)) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="text-heading mb-4">Recent Requests</h2>
          {data.recent_requests.length === 0 ? (
            <p className="text-light">No requests yet</p>
          ) : (
            <div className="space-y-2.5">
              {data.recent_requests.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center gap-3 p-3 bg-surface-50 rounded-xl"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-surface-600 text-sm truncate">
                      {r.service?.name}
                    </p>
                    <p className="text-small--light">
                      {r.user?.full_name} · {formatDateTime(r.created_at)}
                    </p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
