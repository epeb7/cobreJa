import { PaymentStatus } from '@/types';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: PaymentStatus;
  daysOverdue?: number;
  className?: string;
}

export function StatusBadge({ status, daysOverdue, className }: StatusBadgeProps) {
  const baseClasses = 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium';

  switch (status) {
    case PaymentStatus.PAID:
      return (
        <span className={cn(baseClasses, 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400', className)}>
          <CheckCircle size={16} />
          Pago
        </span>
      );
    case PaymentStatus.PENDING:
      return (
        <span className={cn(baseClasses, 'bg-amber-500/20 text-amber-700 dark:text-amber-400', className)}>
          <Clock size={16} />
          Pendente
        </span>
      );
    case PaymentStatus.OVERDUE:
      return (
        <span className={cn(baseClasses, 'bg-red-500/20 text-red-700 dark:text-red-400', className)}>
          <AlertCircle size={16} />
          Atrasado {daysOverdue && `(${daysOverdue}d)`}
        </span>
      );
    default:
      return null;
  }
}
