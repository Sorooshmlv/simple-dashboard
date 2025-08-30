"use client";

import Link from "next/link";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  return (
    <aside
      className={`fixed md:static top-0 left-0 h-full w-64 bg-gray-800 text-white transform 
      ${isOpen ? "translate-x-0" : "-translate-x-full"} 
      transition-transform duration-300 md:translate-x-0 z-50`}
    >
      <div className="p-4 text-xl font-bold">My Dashboard</div>
      <nav className="flex flex-col space-y-2 p-4">
        <Link href="/" className="hover:bg-gray-700 p-2 rounded">
          Home
        </Link>
        <Link href="/users" className="hover:bg-gray-700 p-2 rounded">
          Users
        </Link>
        <Link href="/settings" className="hover:bg-gray-700 p-2 rounded">
          Settings
        </Link>
      </nav>
    </aside>
  );
}
