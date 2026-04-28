import { UUID } from './common';

export interface Client {
  id: UUID;
  name: string;
  whatsapp: string;
  email?: string;
  address?: string;
  observations?: string;
  createdAt: Date;
  updatedAt: Date;
  totalDue: number;
  totalPaid: number;
  status: 'ON_TIME' | 'OVERDUE';
  lastPaymentDate?: Date;
}

export interface CreateClientInput {
  name: string;
  whatsapp: string;
  email?: string;
  address?: string;
  observations?: string;
}

export interface UpdateClientInput extends Partial<CreateClientInput> {
  id: UUID;
}
