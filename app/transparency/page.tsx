'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function TransparencyPage() {
  const { resetFlow } = useApp();

  return (
    <main className="p-4 sm:p-8 max-w-2xl mx-auto space-y-6">
      <div className="border-b pb-4">
        <h1 className="text-3xl font-bold">System Architecture & Transparency</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="border rounded-lg p-5 bg-emerald-50/50 border-emerald-200">
          <h3 className="font-bold text-emerald-900 mb-2">What is Real</h3>
          <ul className="text-sm text-emerald-800 space-y-1 list-disc pl-4">
            <li>State machine transition logic</li>
            <li>Audit log ledger creation</li>
            <li>Reconciliation engine decision tree</li>
          </ul>
        </div>

        <div className="border rounded-lg p-5 bg-amber-50/50 border-amber-200">
          <h3 className="font-bold text-amber-900 mb-2">What is Mocked</h3>
          <ul className="text-sm text-amber-800 space-y-1 list-disc pl-4">
            <li>Citizen & vehicle identity records</li>
            <li>Banking / Payment Gateway endpoints</li>
            <li>Parivahan NIC backend databases</li>
          </ul>
        </div>
      </div>

      <div className="pt-4 flex justify-center">
        <Link href="/">
          <button 
            onClick={resetFlow}
            className="bg-gray-900 text-white px-6 py-2.5 rounded-md font-medium hover:bg-black transition"
          >
            ↺ Restart Flow (Reset Demo)
          </button>
        </Link>
      </div>
    </main>
  );
}
