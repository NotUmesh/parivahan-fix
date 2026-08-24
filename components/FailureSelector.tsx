'use client';

import { useApp } from '@/context/AppContext';
import { FailureModeFlag } from '@/types';

export default function FailureSelector() {
  const { state, setFailureMode } = useApp();

  const modes: { label: string; value: FailureModeFlag }[] = [
    { label: 'Late Webhook', value: 'LATE_WEBHOOK' },
    { label: 'Silent Success', value: 'SILENT_SUCCESS' },
    { label: 'Double Debit', value: 'DOUBLE_DEBIT' },
  ];

  return (
    <div className="bg-slate-100 p-4 rounded-lg border border-slate-300 my-4">
      <h3 className="text-sm font-semibold mb-2">Simulate Failure Mode:</h3>
      <div className="flex gap-2">
        {modes.map((m) => (
          <button
            key={m.value}
            onClick={() => setFailureMode(m.value)}
            className={`px-3 py-1 text-xs rounded font-medium ${
              state.failureMode === m.value
                ? 'bg-amber-600 text-white'
                : 'bg-white text-gray-800 border hover:bg-gray-50'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-2">Selected: <b>{state.failureMode || 'None'}</b></p>
    </div>
  );
}