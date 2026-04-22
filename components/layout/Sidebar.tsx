"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { BookOpen, LayoutDashboard, LineChart, Settings, LogOut } from "lucide-react";
import { AuthHelper } from "@/lib/auth";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "My Progress", href: "/progress", icon: LineChart },
    { name: "Curriculum", href: "/curriculum", icon: BookOpen },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-zinc-200 bg-white">
      {/* Brand Logo Area */}
      <div className="flex h-20 items-center justify-center border-b border-zinc-100">
        <h1 className="text-xl font-bold text-indigo-600 tracking-tight">
          Malayalam<span className="text-zinc-800">Tutor</span>
        </h1>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
              }`}
            >
              <Icon className={`h-5 w-5 ${isActive ? "text-indigo-600" : "text-zinc-400"}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* User Profile / Logout Area */}
      <div className="border-t border-zinc-100 p-4">
        <button 
          onClick={() => {
            // Clear user email for progress tracking
            AuthHelper.clearUserEmail();
            console.log('User email cleared from progress tracking');
            
            // Sign out with NextAuth
            signOut({ callbackUrl: "/login" });
          }}
          className="flex items-center gap-3 px-3 py-2 rounded-md text-zinc-600 hover:bg-zinc-100 transition-colors w-full"
        >
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}