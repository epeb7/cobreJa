import { Installment, PaymentStatus, createUUID, UUID } from '@/types';

// Helper para gerar parcelas de um acordo
export const generateInstallments = (
  agreementId: UUID,
  totalValue: number,
  numberOfInstallments: number,
  firstDueDate: Date,
  markFirstAsPaid: boolean = false
): Installment[] => {
  const installments: Installment[] = [];
  const installmentValue = Math.round((totalValue / numberOfInstallments) * 100) / 100;

  for (let i = 1; i <= numberOfInstallments; i++) {
    const dueDate = new Date(firstDueDate);
    dueDate.setMonth(dueDate.getMonth() + (i - 1));

    const today = new Date();
    let status: PaymentStatus = PaymentStatus.PENDING;
    let paidDate: Date | undefined;
    let daysOverdue: number | undefined;

    if (i === 1 && markFirstAsPaid) {
      status = PaymentStatus.PAID;
      paidDate = new Date(firstDueDate);
      paidDate.setDate(paidDate.getDate() - 2);
    } else if (dueDate < today) {
      status = PaymentStatus.OVERDUE;
      daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
    } else if (Math.random() > 0.7 && i < numberOfInstallments) {
      // 30% de chance de parcelas anteriores já estarem pagas
      status = PaymentStatus.PAID;
      paidDate = new Date(dueDate);
      paidDate.setDate(paidDate.getDate() + Math.floor(Math.random() * 5));
    }

    installments.push({
      id: createUUID() as UUID,
      agreementId,
      installmentNumber: i,
      value: installmentValue,
      dueDate,
      paidDate,
      status,
      daysOverdue,
    });
  }

  return installments;
};

// Mock data de parcelas para exemplo
export const mockInstallments: Installment[] = [];
