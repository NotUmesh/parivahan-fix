'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function HomePage() {
  const { state } = useApp();
  const { citizen } = state;

  return (
    <main className="p-4 sm:p-8 max-w-2xl mx-auto space-y-6">
      <div className="border-b pb-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">Step 1 of 4</span>
        <h1 className="text-3xl font-bold mt-1">Vehicle Tax & License Renewal</h1>
      </div>

      <div className="bg-white border rounded-lg p-6 space-y-3 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">Citizen Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div><span className="text-gray-500">Name:</span> <p className="font-medium">{citizen.fullName}</p></div>
          <div><span className="text-gray-500">Phone:</span> <p className="font-medium">{citizen.phone}</p></div>
          <div><span className="text-gray-500">License No:</span> <p className="font-medium">{citizen.licenseNumber}</p></div>
          <div><span className="text-gray-500">Application ID:</span> <p className="font-medium">{citizen.applicationId}</p></div>
          <div><span className="text-gray-500">Vehicle No:</span> <p className="font-medium">{citizen.vehicleNumber}</p></div>
          <div><span className="text-gray-500">Renewal Fee:</span> <p className="font-medium text-green-700">₹{citizen.renewalFee}</p></div>
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Link href="/pay">
          <button className="bg-blue-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-blue-700 transition">
            Proceed to Payment →
          </button>
        </Link>
      </div>
    </main>
  );
}
