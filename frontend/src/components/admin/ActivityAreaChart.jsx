import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const PIE_COLORS = ["#fe8ec8", "#3aec7c", "#fdc86e", "#73e0fe", "#d0d2d6"];

const RANGES = [
  { label: "7D", days: 7 },
  { label: "14D", days: 14 },
  { label: "30D", days: 30 },
];

const SERIES = [
  { key: "users", name: "Users", color: "#37dbfc" }, // brand blue 
  { key: "requests", name: "Requests", color: "#ff6ab7" }, // purple
  { key: "bookings", name: "Bookings", color: "#0de406" }, // green
];

// "2026-05-10" -> "10 May". Appending T00:00:00 avoids the UTC off-by-one-day bug.
const formatDay = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-surface-200 rounded-xl shadow-card px-3 py-2 text-xs">
      <p className="font-semibold text-surface-900 mb-1">{formatDay(label)}</p>
      {payload.map((p) => (
        <p
          key={p.dataKey}
          className="flex items-center gap-1.5 text-surface-600 ${{ background: p.color }}"
        >
          <span style={{ color: p.color }}>
            {p.name} : {p.value}
          </span>
        </p>
      ))}
    </div>
  );
}

export default function ActivityAreaChart({ data = [] }) {
  const [days, setDays] = useState(7);

  // data is ordered oldest -> newest, so the last N rows = the last N days
  const visible = useMemo(() => data.daily_activity.slice(-days), [data, days]);

  const totals = useMemo(
    () =>
      SERIES.map((s) => ({
        ...s,
        total: visible.reduce((sum, row) => sum + (row[s.key] || 0), 0),
      })),
    [visible],
  );

  const isEmpty = totals.every((t) => t.total === 0);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 card">
          <h2 className="text-heading mb-4">Requests — Last 7 Days</h2>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart
              data={data.daily_requests}
              margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="date"
                tickFormatter={formatDay}
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={true}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                allowDecimals={false}
                tickLine={false}
                axisLine={true}
              />
              <Tooltip
                formatter={(v) => [v, "Requests"]}
                cursor={{ fill: "rgba(224, 227, 229, 0.4)" }}
                labelFormatter={(l) => (
                  <span className="font-semibold text-slate-900">
                    {" "}
                    {formatDay(l)}
                  </span>
                )}
                contentStyle={{ borderRadius: "10px", fontSize: "12px" }}
              />
              <Bar
                dataKey="count"
                fill="#3ec1fd"
                radius={[4, 4, 0, 0]}
                isAnimationActive={true}
                animationEasing="ease"
                animationDuration={1000}
                animationBegin={100}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="text-heading mb-4">Status Distribution</h2>
          {data.status_distribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart style={{ width: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }} responsive>
                <Pie
                  data={data.status_distribution}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  label={({ status, percent }) =>
                    `${status} ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={false}
                  fontSize={10}
                  isAnimationActive={true}
                  animationEasing="ease"
                  animationDuration={1000}
                  animationBegin={100}
                >
                  {data.status_distribution.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: "10px", fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-48 text-light">
              No data yet
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-2 card mt-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <h2 className="text-heading">Activity Overview</h2>
          <div>
            <div className="flex gap-4 mt-1">
              {totals.map((t) => (
                <span
                  key={t.key}
                  className="flex items-center gap-1.5 text-xs text-surface-500"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: t.color }}
                  />
                  {t.name}:{" "}
                  <span className="font-semibold text-surface-800">
                    {t.total}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex bg-surface-100 rounded-lg p-0.5">
            {RANGES.map((r) => (
              <button
                key={r.days}
                type="button"
                onClick={() => setDays(r.days)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                  days === r.days
                    ? "bg-white text-brand-500 shadow-sm"
                    : "text-surface-500 hover:text-surface-800"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="relative">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart
              data={visible}
              margin={{ top: 10, right: 8, left: -20, bottom: 0 }}
            >
              <defs>
                {SERIES.map((s) => (
                  <linearGradient
                    key={s.key}
                    id={`grad-${s.key}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor={s.color} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={s.color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="date"
                tickFormatter={formatDay}
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={true}
                minTickGap={24}
              />
              <YAxis
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={true}
                allowDecimals={false} // counts are whole numbers
              />
              <Tooltip
                content={<ChartTooltip />}
                cursor={{ stroke: "#cbd5e1" }}
              />

              {SERIES.map((s) => (
                <Area
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.name}
                  stroke={s.color}
                  strokeWidth={1}
                  fill={`url(#grad-${s.key})`}
                  activeDot={{ r: 4, stroke: s.color }}
                  animationDuration={800}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>

          {isEmpty && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-xs text-surface-400 bg-white/80 px-3 py-1 rounded-full">
                No activity in this period
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
