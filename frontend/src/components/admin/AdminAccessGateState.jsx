'use client';

import Link from 'next/link';

export default function AdminAccessGateState({ state }) {
  if (state === 'guest') {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Login required</h1>
          <p className="mt-2 text-slate-600">Please login to continue.</p>
          <Link href="/account" className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  if (state === 'forbidden') {
    return (
      <div className="page-shell py-8">
        <div className="surface-card p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-950">Admin access only</h1>
          <p className="mt-2 text-slate-600">Your account is a normal user account.</p>
        </div>
      </div>
    );
  }

  return null;
}
