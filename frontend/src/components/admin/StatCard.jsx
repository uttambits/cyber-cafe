import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatCard({ title, value, icon: Icon, color = 'brand', trend, subtitle }) {
  const colors = {
    brand: 'bg-brand-50 text-brand-500',
    green: 'bg-green-50 text-green-500',
    orange: 'bg-orange-50 text-orange-500',
    purple: 'bg-purple-50 text-purple-500',
    red: 'bg-red-50 text-red-500',
  }

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={20} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-sm font-semibold pt-2 rounded-full ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <p className="text-xl font-semibold text-surface-900 font-display">{value}</p>
      <p className="text-regular font-medium mt-0.5">{title}</p>
      {subtitle && <p className="text-small--light mt-1">{subtitle}</p>}
    </div>
  )
}
