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
    default: 'bg-card border-border',
    primary: 'bg-primary/10 border-primary/20',
    success: 'bg-emerald-500/10 border-emerald-500/20',
    warning: 'bg-amber-500/10 border-amber-500/20',
    danger: 'bg-red-500/10 border-red-500/20',
  };

  const trendColor = trend && trend > 0 ? 'text-emerald-600' : 'text-red-600';
  const TrendIcon = trend && trend > 0 ? TrendingUp : TrendingDown;

  return (
    <div
      className={cn(
        'p-6 rounded-lg border backdrop-blur-sm transition-transform hover:scale-105',
        variantClasses[variant],
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {trend !== undefined && (
            <div className={cn('flex items-center gap-1 mt-2 text-sm', trendColor)}>
              <TrendIcon size={16} />
              <span>{Math.abs(trend)}% {trendLabel || 'vs mês anterior'}</span>
            </div>
          )}
        </div>
        <div className="text-primary opacity-20 ml-4">{icon}</div>
      </div>
    </div>
  );
}
