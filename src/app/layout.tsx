import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VIP Dashboard",
  description: "Modern Dashboard layout using TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-gray-100 antialiased`}
      >
        <div className="flex min-h-screen gap-6 p-4 bg-purple-200">
          
          {/* Sidebar */}
          <aside className="w-72 h-screen bg-orange-600 to-b from-white/8 to-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 fixed shadow-2xl">
            <h2 className="text-4xl font-bold mb-12 text-white">
              VIP Dashboard
            </h2>

            <nav className="space-y-2">
              <Link
                href="/"
                className="flex items-center gap-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 p-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 border border-white/5 hover:border-white/20 group"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">🏠</span> 
                <span className="font-medium">Home</span>
              </Link>

              <Link
                href="/products"
                className="flex items-center gap-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 p-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 border border-white/5 hover:border-white/20 group"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">📦</span> 
                <span className="font-medium">Products</span>
              </Link>

              <Link
                href="/orders"
                className="flex items-center gap-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 p-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 border border-white/5 hover:border-white/20 group"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">🛍️</span> 
                <span className="font-medium">Orders</span>
              </Link>

              <Link
                href="/settings"
                className="flex items-center gap-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 hover:from-blue-500/20 hover:to-purple-500/20 p-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 border border-white/5 hover:border-white/20 group"
              >
                <span className="text-xl group-hover:scale-110 transition-transform">⚙️</span> 
                <span className="font-medium">Settings</span>
              </Link>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="ml-80 flex-1">
            <header className="bg-purple-600 to-r from-white/10 to-white/5 backdrop-blur-xl border border-white/10 shadow-2xl p-8 rounded-2xl mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                Welcome to VIP Admin Area
              </h1>
              <h1 className="text-white text-2xl font-bold mb-2">Manage your dashboard with modern design</h1>
            </header>

            <div className="bg-black to-br from-white/8 to-white/5 backdrop-blur-xl border border-white/10 shadow-2xl p-10 rounded-2xl min-h-[70vh]">
              {children}
            </div>
          </main>

        </div>
      </body>
    </html>
  );
}
