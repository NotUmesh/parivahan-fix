// 1. Citizen & Vehicle Profile
export interface CitizenProfile {
  id: string;
  fullName: string;
  licenseNumber: string;
  applicationId: string;
  phone: string;
  vehicleNumber: string;
  vehicleType: '2W' | '4W' | 'Commercial';
  renewalFee: number;
}

// 2. Audit Trail Record
export interface AuditLogEntry {
  id: string;
  timestamp: string; // ISO String
  event: string;
  source: 'CITIZEN_UI' | 'PAYMENT_GATEWAY' | 'PARIVAHAN_CORE' | 'AUTO_HEAL_BOT';
  details?: Record<string, unknown>;
}

// 3. Application State & Reconciliation Lifecycle
export type PaymentStatus = 
  | 'PENDING'
  | 'PROCESSING'
  | 'FAILED_GLITCH'
  | 'SILENT_SUCCESS'
  | 'RECONCILED'
  | 'FAILED_REFUNDED';

export interface ApplicationState {
  applicationId: string;
  citizen: CitizenProfile;
  paymentStatus: PaymentStatus;
  transactionId?: string;
  amountPaid: number;
  failureMode?: FailureModeFlag;
  auditTrail: AuditLogEntry[];
  updatedAt: string;
}

// 4. The 3 Explicit Failure Mode Flags
export type FailureModeFlag = 
  | 'LATE_WEBHOOK'    // Gateway took payment, webhook timed out; auto-healer catches on retry
  | 'SILENT_SUCCESS'  // Money debited, Parivahan API returned 500; auto-healer verifies ledger
  | 'DOUBLE_DEBIT';   // User retried after error and was charged twice; auto-healer triggers refund

// 5. API Response Contract for Reconciliation Engine
export interface HealResponse {
  success: boolean;
  actionTaken: 'SYNCED_STATE' | 'REFUND_ISSUED' | 'MANUAL_REVIEW';
  message: string;
  updatedState: ApplicationState;
}