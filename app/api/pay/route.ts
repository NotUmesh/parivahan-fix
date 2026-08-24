import { NextRequest, NextResponse } from 'next/server';

import { appendAuditLog, getApplication, updateApplication } from '@/lib/db';
import { type AuditLogEntry, type FailureModeFlag } from '@/types';

type PaymentRequestBody = {
  applicationId: string;
  failureMode?: FailureModeFlag;
};

function createAuditLog(
  event: string,
  details?: Record<string, unknown>,
): AuditLogEntry {
  return {
    id: `payment-${Date.now()}`,
    timestamp: new Date().toISOString(),
    event,
    source: 'PAYMENT_GATEWAY',
    details,
  };
}

export async function POST(request: NextRequest) {
  const { applicationId, failureMode } = (await request.json()) as PaymentRequestBody;

  if (!getApplication(applicationId)) {
    return NextResponse.json({ error: 'Application not found' }, { status: 404 });
  }

  switch (failureMode) {
    case 'LATE_WEBHOOK':
      updateApplication(applicationId, {
        paymentStatus: 'PROCESSING',
        failureMode,
      });
      appendAuditLog(
        applicationId,
        createAuditLog('Gateway accepted payment; webhook is delayed', { failureMode }),
      );
      return NextResponse.json({
        success: true,
        status: 'PROCESSING',
        note: 'Gateway accepted payment, webhook delayed',
      });

    case 'SILENT_SUCCESS':
      return NextResponse.json({ error: 'Gateway Timeout' }, { status: 500 });

    case 'DOUBLE_DEBIT':
      updateApplication(applicationId, {
        paymentStatus: 'FAILED_GLITCH',
        failureMode,
      });
      appendAuditLog(
        applicationId,
        createAuditLog('Double payment attempt detected and flagged', { failureMode }),
      );
      return NextResponse.json({
        success: true,
        status: 'DOUBLE_DEBIT_FLAGGED',
      });

    default:
      updateApplication(applicationId, {
        paymentStatus: 'RECONCILED',
        failureMode: undefined,
      });
      appendAuditLog(
        applicationId,
        createAuditLog('Payment reconciled successfully'),
      );
      return NextResponse.json({ success: true, status: 'RECONCILED' });
  }
}
