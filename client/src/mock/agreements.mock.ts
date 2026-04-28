import { Agreement, AgreementStatus, createUUID, UUID } from '@/types';
import { generateInstallments } from './installments.mock';
import { mockClients } from './clients.mock';
import { mockServices } from './services.mock';

const generateAgreements = (): Agreement[] => {
  const agreements: Agreement[] = [];

  // Acordo 1: João Silva - Instalação Elétrica
  const agreement1Id = createUUID() as UUID;
  agreements.push({
    id: agreement1Id,
    clientId: mockClients[0].id,
    serviceId: mockServices[0].id,
    totalValue: 1500,
    numberOfInstallments: 3,
    installmentsPaid: 3,
    firstInstallmentDate: new Date('2024-03-15'),
    status: AgreementStatus.COMPLETED,
    createdAt: new Date('2024-03-10'),
    updatedAt: new Date('2024-04-20'),
    installments: generateInstallments(
      agreement1Id,
      1500,
      3,
      new Date('2024-03-15'),
      false
    ),
  });

  // Acordo 2: Maria Oliveira - Reforma de Banheiro
  const agreement2Id = createUUID() as UUID;
  const installments2 = generateInstallments(
    agreement2Id,
    3500,
    6,
    new Date('2024-02-20'),
    false
  );
  agreements.push({
    id: agreement2Id,
    clientId: mockClients[1].id,
    serviceId: mockServices[4].id,
    totalValue: 3500,
    numberOfInstallments: 6,
    installmentsPaid: 3,
    firstInstallmentDate: new Date('2024-02-20'),
    status: AgreementStatus.ACTIVE,
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-04-22'),
    installments: installments2,
  });

  // Acordo 3: Carlos Mendes - Reparo de Fiação
  const agreement3Id = createUUID() as UUID;
  agreements.push({
    id: agreement3Id,
    clientId: mockClients[2].id,
    serviceId: mockServices[1].id,
    totalValue: 350,
    numberOfInstallments: 2,
    installmentsPaid: 2,
    firstInstallmentDate: new Date('2024-04-01'),
    status: AgreementStatus.COMPLETED,
    createdAt: new Date('2024-03-28'),
    updatedAt: new Date('2024-04-15'),
    installments: generateInstallments(
      agreement3Id,
      350,
      2,
      new Date('2024-04-01'),
      false
    ),
  });

  // Acordo 4: Ana Paula - Personal Training
  const agreement4Id = createUUID() as UUID;
  const installments4 = generateInstallments(
    agreement4Id,
    1200,
    12,
    new Date('2024-03-01'),
    false
  );
  agreements.push({
    id: agreement4Id,
    clientId: mockClients[3].id,
    serviceId: mockServices[11].id,
    totalValue: 1200,
    numberOfInstallments: 12,
    installmentsPaid: 8,
    firstInstallmentDate: new Date('2024-03-01'),
    status: AgreementStatus.ACTIVE,
    createdAt: new Date('2024-02-25'),
    updatedAt: new Date('2024-04-22'),
    installments: installments4,
  });

  // Acordo 5: Roberto Alves - Instalação Hidráulica (INADIMPLENTE)
  const agreement5Id = createUUID() as UUID;
  const installments5 = generateInstallments(
    agreement5Id,
    1200,
    4,
    new Date('2024-02-15'),
    false
  );
  agreements.push({
    id: agreement5Id,
    clientId: mockClients[4].id,
    serviceId: mockServices[2].id,
    totalValue: 1200,
    numberOfInstallments: 4,
    installmentsPaid: 1,
    firstInstallmentDate: new Date('2024-02-15'),
    status: AgreementStatus.DEFAULTED,
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-04-22'),
    installments: installments5,
  });

  // Acordo 6: Fernanda Martins - Limpeza Residencial
  const agreement6Id = createUUID() as UUID;
  const installments6 = generateInstallments(
    agreement6Id,
    600,
    3,
    new Date('2024-03-20'),
    false
  );
  agreements.push({
    id: agreement6Id,
    clientId: mockClients[5].id,
    serviceId: mockServices[9].id,
    totalValue: 600,
    numberOfInstallments: 3,
    installmentsPaid: 1,
    firstInstallmentDate: new Date('2024-03-20'),
    status: AgreementStatus.ACTIVE,
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-04-22'),
    installments: installments6,
  });

  // Acordo 7: Lucas Pereira - Pintura Residencial
  const agreement7Id = createUUID() as UUID;
  const installments7 = generateInstallments(
    agreement7Id,
    1800,
    2,
    new Date('2024-04-10'),
    true
  );
  agreements.push({
    id: agreement7Id,
    clientId: mockClients[6].id,
    serviceId: mockServices[12].id,
    totalValue: 1800,
    numberOfInstallments: 2,
    installmentsPaid: 1,
    firstInstallmentDate: new Date('2024-04-10'),
    status: AgreementStatus.ACTIVE,
    createdAt: new Date('2024-04-08'),
    updatedAt: new Date('2024-04-20'),
    installments: installments7,
  });

  // Acordo 8: Beatriz Gomes - Aulas de Inglês
  const agreement8Id = createUUID() as UUID;
  const installments8 = generateInstallments(
    agreement8Id,
    400,
    4,
    new Date('2024-01-15'),
    false
  );
  agreements.push({
    id: agreement8Id,
    clientId: mockClients[7].id,
    serviceId: mockServices[6].id,
    totalValue: 400,
    numberOfInstallments: 4,
    installmentsPaid: 4,
    firstInstallmentDate: new Date('2024-01-15'),
    status: AgreementStatus.COMPLETED,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-02-15'),
    installments: installments8,
  });

  // Acordo 9: Gustavo Henrique - Reparo de Vazamento (NOVO, COM ATRASO)
  const agreement9Id = createUUID() as UUID;
  const installments9 = generateInstallments(
    agreement9Id,
    1500,
    3,
    new Date('2024-03-25'),
    false
  );
  agreements.push({
    id: agreement9Id,
    clientId: mockClients[8].id,
    serviceId: mockServices[3].id,
    totalValue: 1500,
    numberOfInstallments: 3,
    installmentsPaid: 0,
    firstInstallmentDate: new Date('2024-03-25'),
    status: AgreementStatus.DEFAULTED,
    createdAt: new Date('2024-03-20'),
    updatedAt: new Date('2024-04-22'),
    installments: installments9,
  });

  // Acordo 10: Isabela Martins - Manicure e Pedicure
  const agreement10Id = createUUID() as UUID;
  const installments10 = generateInstallments(
    agreement10Id,
    240,
    3,
    new Date('2024-02-01'),
    false
  );
  agreements.push({
    id: agreement10Id,
    clientId: mockClients[9].id,
    serviceId: mockServices[8].id,
    totalValue: 240,
    numberOfInstallments: 3,
    installmentsPaid: 3,
    firstInstallmentDate: new Date('2024-02-01'),
    status: AgreementStatus.COMPLETED,
    createdAt: new Date('2024-01-28'),
    updatedAt: new Date('2024-02-15'),
    installments: installments10,
  });

  return agreements;
};

export const mockAgreements = generateAgreements();
