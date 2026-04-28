import { UUID } from './common';
import { PaymentStatus } from './common';

export interface Installment {
  id: UUID;
  agreementId: UUID;
  installmentNumber: number;
  value: number;
  dueDate: Date;
  paidDate?: Date;
  status: PaymentStatus;
  daysOverdue?: number;
}

export interface CreateInstallmentInput {
  agreementId: UUID;
  installmentNumber: number;
  value: number;
  dueDate: Date;
}

export interface UpdateInstallmentInput {
  id: UUID;
  status: PaymentStatus;
  paidDate?: Date;
}
