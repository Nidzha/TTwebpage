import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "TTBus — Group Bus & Driver Rentals",
  description: "Hire verified buses with experienced drivers for family and corporate trips.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <nav className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-blue-600">
              TTBus
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link href="/search" className="text-gray-600 hover:text-gray-900">
                Browse Buses
              </Link>
              <span className="bg-blue-600 text-white px-4 py-2 rounded-lg">
                List Your Bus (Coming Soon)
              </span>
            </div>
          </div>
        </nav>

        {children}
      </body>
    </html>
  );
}