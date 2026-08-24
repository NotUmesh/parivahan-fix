'use client';

import React, { createContext, useContext, useState } from 'react';
import { ApplicationState, FailureModeFlag, AuditLogEntry } from '@/types';
import { initialMockState } from '@/lib/mockData';

interface AppContextType {
  state: ApplicationState;
  setFailureMode: (mode: FailureModeFlag) => void;
  triggerPayment: () => void;
  triggerAutoHeal: () => void;
  resetFlow: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ApplicationState>(initialMockState);

  const setFailureMode = (mode: FailureModeFlag) => {
    setState((prev) => ({ ...prev, failureMode: mode }));
  };

  const triggerPayment = () => {
    const timestamp = new Date().toISOString();
    const newLog: AuditLogEntry = {
      id: `log-${Date.now()}`,
      timestamp,
      event: `Payment initiated. Failure flag active: ${state.failureMode || 'NONE'}`,
      source: 'CITIZEN_UI',
    };

    setState((prev) => ({
      ...prev,
      paymentStatus: 'PROCESSING',
      auditTrail: [...prev.auditTrail, newLog],
      updatedAt: timestamp,
    }));
  };

  const triggerAutoHeal = () => {
    const timestamp = new Date().toISOString();
    let actionMessage = '';

    if (state.failureMode === 'DOUBLE_DEBIT') {
      actionMessage = 'Detected double debit. Excess charge of ₹1,200 refunded automatically.';
    } else if (state.failureMode === 'LATE_WEBHOOK') {
      actionMessage = 'Late webhook reconciled with payment gateway ledger. Renewal complete.';
    } else {
      actionMessage = 'Silent success state verified via database polling. Status synchronized.';
    }

    const newLog: AuditLogEntry = {
      id: `log-${Date.now()}`,
      timestamp,
      event: `Auto-heal action: ${actionMessage}`,
      source: 'AUTO_HEAL_BOT',
    };

    setState((prev) => ({
      ...prev,
      paymentStatus: prev.failureMode === 'DOUBLE_DEBIT' ? 'FAILED_REFUNDED' : 'RECONCILED',
      auditTrail: [...prev.auditTrail, newLog],
      updatedAt: timestamp,
    }));
  };

  const resetFlow = () => setState(initialMockState);

  return (
    <AppContext.Provider value={{ state, setFailureMode, triggerPayment, triggerAutoHeal, resetFlow }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};