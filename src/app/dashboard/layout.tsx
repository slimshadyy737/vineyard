import type { ReactNode } from "react";
import Link from "next/link";
import { Leaf, LayoutDashboard, Bell, Radio, Settings, ChevronLeft } from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const navItems = [
    { href: "/dashboard", label: "Overview", icon: <LayoutDashboard className="w-5 h-5" /> },
    { href: "/dashboard/alerts", label: "Alerts", icon: <Bell className="w-5 h-5" /> },
    { href: "/dashboard/sensors", label: "Sensors", icon: <Radio className="w-5 h-5" /> },
    { href: "/dashboard/settings", label: "Settings", icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white fixed top-0 left-0 bottom-0 z-40">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terroir-600 to-terroir-800 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight">Terroir Monitor</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-vine-500 animate-pulse" />
                <span className="text-xs text-slate-400">Live</span>
              </div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition-all text-sm font-medium"
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 mx-3 mb-4 rounded-xl bg-slate-800/50 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Subscription</span>
            <span className="text-xs font-semibold text-terroir-400">Professional</span>
          </div>
          <div className="text-xs text-slate-500">Expires Dec 31, 2026</div>
          <div className="mt-3 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-vine-500" />
            <span className="text-xs text-slate-400">27/27 Sensors Active</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between bg-slate-900 text-white px-4 py-3 sticky top-0 z-30">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-terroir-700 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm">Terroir Monitor</span>
          </Link>
          <Link href="/" className="text-slate-400">
            <ChevronLeft className="w-5 h-5" />
          </Link>
        </header>

        {/* Mobile Nav */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-30 px-2 py-1 flex justify-around">
          {navItems.slice(0, 4).map((item) => (
            <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 py-2 px-3 text-slate-600 hover:text-terroir-700">
              {item.icon}
              <span className="text-xs">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="pb-20 md:pb-0">
          {children}
        </div>
      </main>
    </div>
  );
}
