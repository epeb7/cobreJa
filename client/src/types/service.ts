import { UUID } from './common';

export type ServiceCategory = 
  | 'ELECTRICAL'
  | 'PLUMBING'
  | 'CONSTRUCTION'
  | 'EDUCATION'
  | 'AESTHETICS'
  | 'CLEANING'
  | 'MAINTENANCE'
  | 'PERSONAL_TRAINING'
  | 'OTHER';

export interface Service {
  id: UUID;
  name: string;
  description?: string;
  defaultValue: number;
  category: ServiceCategory;
  createdAt: Date;
  updatedAt: Date;
  timesPerformed?: number;
  averageTicket?: number;
}

export interface CreateServiceInput {
  name: string;
  description?: string;
  defaultValue: number;
  category: ServiceCategory;
}

export interface UpdateServiceInput extends Partial<CreateServiceInput> {
  id: UUID;
}

export const SERVICE_CATEGORIES: Record<ServiceCategory, string> = {
  ELECTRICAL: 'Elétrica',
  PLUMBING: 'Hidráulica',
  CONSTRUCTION: 'Construção',
  EDUCATION: 'Educação',
  AESTHETICS: 'Estética',
  CLEANING: 'Limpeza',
  MAINTENANCE: 'Manutenção',
  PERSONAL_TRAINING: 'Personal Training',
  OTHER: 'Outro',
};
