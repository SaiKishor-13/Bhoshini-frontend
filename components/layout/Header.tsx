"use client";

import { Bell, Search, User } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 w-full items-center justify-between border-b border-zinc-200 bg-white px-8">
      
      <div className="flex w-full max-w-md items-center rounded-full bg-zinc-100 px-4 py-2">
        <Search className="h-5 w-5 text-zinc-400" />
        <input 
          type="text" 
          placeholder="Search lessons or vocabulary..." 
          className="ml-2 w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-zinc-400 hover:text-indigo-600 transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-rose-500 border-2 border-white"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-zinc-200 pl-6 cursor-pointer">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
            <User className="h-5 w-5" />
          </div>
          <div className="hidden flex-col md:flex">
            <span className="text-sm font-semibold text-zinc-900">Student Profile</span>
            <span className="text-xs text-zinc-500">Beginner Level</span>
          </div>
        </div>
      </div>
    </header>
  );
}