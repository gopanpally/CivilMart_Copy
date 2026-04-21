import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="page-shell grid gap-8 py-10 md:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold text-slate-950">CivilMart</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Premium construction marketplace for contractors, builders and procurement teams.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">Marketplace</p>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <Link href="/shop" className="block hover:text-slate-950">All products</Link>
            <Link href="/deals" className="block hover:text-slate-950">Offers</Link>
            <Link href="/checkout" className="block hover:text-slate-950">GST invoices</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">Support</p>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <Link href="/contact" className="block hover:text-slate-950">Contact</Link>
            <Link href="/resources" className="block hover:text-slate-950">Calculators</Link>
            <Link href="/b2b" className="block hover:text-slate-950">Bulk orders</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">Operations</p>
          <div className="mt-3 space-y-2 text-sm text-slate-600">
            <p>Location-based delivery messaging</p>
            <p>Razorpay / UPI placeholder ready</p>
            <p>Order by ton / truck supported</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
