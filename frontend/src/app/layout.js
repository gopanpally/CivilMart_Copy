import { Suspense } from 'react';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingContactRail from '@/components/layout/FloatingContactRail';
import { CartProvider } from '@/components/providers/CartProvider';
import { CatalogDataProvider } from '@/hooks/useCatalogData';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata = {
  title: {
    default: 'CivilMart | Construction Materials Marketplace',
    template: '%s | CivilMart',
  },
  description: 'Modern construction materials e-commerce platform for contractors and builders.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <CatalogDataProvider>
            <ToastProvider>
              <div className="min-h-screen bg-slate-50 text-slate-900">
                <Suspense fallback={<div className="h-[105px] border-b border-slate-200 bg-white/95" />}>
                  <Header />
                </Suspense>
                <FloatingContactRail />
                <main className="pb-12 md:pb-12 max-md:pb-20">{children}</main>
                <Footer />
              </div>
            </ToastProvider>
          </CatalogDataProvider>
        </CartProvider>
      </body>
    </html>
  );
}
