import { ApplicationState } from '@/types';

export const initialMockState: ApplicationState = {
  applicationId: 'PAR-2026-889102',
  citizen: {
    id: 'CIT-4402',
    fullName: 'Ramesh Kumar',
    licenseNumber: 'TN-01-20180049201',
    applicationId: 'PAR-2026-889102',
    phone: '+91 98765 43210',
    vehicleNumber: 'TN-01-AB-1234',
    vehicleType: '4W',
    renewalFee: 1200,
  },
  paymentStatus: 'PENDING',
  amountPaid: 1200,
  auditTrail: [
    {
      id: 'log-101',
      timestamp: new Date().toISOString(),
      event: 'Renewal application initiated',
      source: 'CITIZEN_UI',
    },
  ],
  updatedAt: new Date().toISOString(),
};