import { UUID } from './common';
import { AgreementStatus } from './common';
import { Installment } from './installment';

export interface Agreement {
  id: UUID;
  clientId: UUID;
  serviceId: UUID;
  totalValue: number;
  numberOfInstallments: number;
  installmentsPaid: number;
  firstInstallmentDate: Date;
  status: AgreementStatus;
  createdAt: Date;
  updatedAt: Date;
  installments: Installment[];
  cancellationReason?: string;
  cancelledAt?: Date;
}

export interface CreateAgreementInput {
  clientId: UUID;
  serviceId: UUID;
  totalValue: number;
  numberOfInstallments: number;
  firstInstallmentDate: Date;
  markFirstAsPaid?: boolean;
}

export interface UpdateAgreementInput {
  id: UUID;
  status?: AgreementStatus;
  cancellationReason?: string;
}

export interface AgreementWithClientAndService extends Agreement {
  clientName: string;
  serviceName: string;
  clientWhatsapp: string;
}
