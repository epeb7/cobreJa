import { PaymentStatus } from '@/types';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: PaymentStatus;
  daysOverdue?: number;
  className?: string;
}

export function StatusBadge({ status, daysOverdue, className }: StatusBadgeProps) {
  const baseClasses = 'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold backdrop-blur-sm transition-all duration-200';

  switch (status) {
    case PaymentStatus.PAID:
      return (
        <span className={cn(baseClasses, 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30 hover:border-emerald-500/50', className)}>
          <CheckCircle size={16} className="animate-pulse" />
          Pago
        </span>
      );
    case PaymentStatus.PENDING:
      return (
        <span className={cn(baseClasses, 'bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30 hover:border-amber-500/50', className)}>
          <Clock size={16} className="animate-spin" style={{ animationDuration: '3s' }} />
          Pendente
        </span>
      );
    case PaymentStatus.OVERDUE:
      return (
        <span className={cn(baseClasses, 'bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 hover:border-red-500/50', className)}>
          <AlertCircle size={16} className="animate-pulse" />
          Atrasado {daysOverdue && `(${daysOverdue}d)`}
        </span>
      );
    default:
      return null;
  }
}
