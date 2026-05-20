import { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: number;
  trendLabel?: string;
  className?: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
}

export function KPICard({
  title,
  value,
  icon,
  trend,
  trendLabel,
  className,
  variant = 'default',
}: KPICardProps) {
  const variantClasses = {
    default: 'bg-gradient-to-br from-slate-800 to-slate-700/50 border-slate-700/50 hover:border-slate-600/50',
    primary: 'bg-gradient-to-br from-blue-900/40 to-blue-800/20 border-blue-700/50 hover:border-blue-600/50',
    success: 'bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 border-emerald-700/50 hover:border-emerald-600/50',
    warning: 'bg-gradient-to-br from-amber-900/40 to-amber-800/20 border-amber-700/50 hover:border-amber-600/50',
    danger: 'bg-gradient-to-br from-red-900/40 to-red-800/20 border-red-700/50 hover:border-red-600/50',
  };

  const trendColor = trend && trend > 0 ? 'text-emerald-400' : 'text-red-400';
  const TrendIcon = trend && trend > 0 ? TrendingUp : TrendingDown;

  const iconColorClasses = {
    default: 'text-blue-400',
    primary: 'text-blue-400',
    success: 'text-emerald-400',
    warning: 'text-amber-400',
    danger: 'text-red-400',
  };

  return (
    <div
      className={cn(
        'p-6 rounded-xl border backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 group',
        variantClasses[variant],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-slate-400 mb-2 font-medium">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {trend !== undefined && (
            <div className={cn('flex items-center gap-1 mt-3 text-sm font-medium', trendColor)}>
              <TrendIcon size={16} />
              <span>{Math.abs(trend)}% {trendLabel || 'vs mês anterior'}</span>
            </div>
          )}
        </div>
        <div className={cn('opacity-60 group-hover:opacity-100 transition-opacity', iconColorClasses[variant])}>
          {icon}
        </div>
      </div>
    </div>
  );
}
