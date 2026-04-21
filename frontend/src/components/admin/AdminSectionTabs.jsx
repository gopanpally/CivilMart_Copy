'use client';

import Link from 'next/link';

export default function AdminSectionTabs({ active }) {
  const links = [
    { href: '/admin/dashboard', label: 'Sales Dashboard', key: 'dashboard' },
    { href: '/admin', label: 'Categories', key: 'categories' },
  ];

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {links.map((link) => (
        <Link
          key={link.key}
          href={link.href}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            active === link.key
              ? 'bg-slate-950 text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
