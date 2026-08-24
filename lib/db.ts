import { type ApplicationState, type AuditLogEntry } from '@/types';
import { initialMockState } from '@/lib/mockData';

const applications = new Map<string, ApplicationState>([
  [initialMockState.applicationId, structuredClone(initialMockState)],
]);

export function getApplication(id: string): ApplicationState | undefined {
  return applications.get(id);
}

export function updateApplication(
  id: string,
  partial: Partial<ApplicationState>,
): ApplicationState | undefined {
  const application = applications.get(id);

  if (!application) {
    return undefined;
  }

  const updatedApplication: ApplicationState = {
    ...application,
    ...partial,
    updatedAt: new Date().toISOString(),
  };

  applications.set(id, updatedApplication);
  return updatedApplication;
}

export function appendAuditLog(
  id: string,
  log: AuditLogEntry,
): ApplicationState | undefined {
  const application = applications.get(id);

  if (!application) {
    return undefined;
  }

  return updateApplication(id, {
    auditTrail: [...application.auditTrail, log],
  });
}
