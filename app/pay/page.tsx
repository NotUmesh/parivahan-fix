'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import FailureSelector from '@/components/FailureSelector';

export default function PayPage() {
  const { state, triggerPayment } = useApp();

  return (
    <main className="p-4 sm:p-8 max-w-2xl mx-auto space-y-6">
      <div className="border-b pb-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">Step 2 of 4</span>
        <h1 className="text-3xl font-bold mt-1">Payment Gateway</h1>
      </div>

      <div className="bg-white border rounded-lg p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b pb-3">
          <span className="text-gray-600">Total Amount Due</span>
          <span className="text-2xl font-bold text-gray-900">₹{state.amountPaid}</span>
        </div>

        {/* Demo Controller inside Payment Page */}
        <FailureSelector />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:justify-between sm:items-center pt-2">
        <Link href="/">
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md font-medium hover:bg-gray-200">
            ← Back
          </button>
        </Link>
        <Link href="/processing">
          <button 
            onClick={triggerPayment}
            className="bg-green-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-green-700 transition"
          >
            Pay ₹{state.amountPaid} Now →
          </button>
        </Link>
      </div>
    </main>
  );
}
