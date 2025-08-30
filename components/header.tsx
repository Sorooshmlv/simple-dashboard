"use client";

import { Menu } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

export default function Header({ isOpen, setIsOpen }: HeaderProps) {
  return (
    <header className="flex items-center justify-between bg-white border-b p-4 shadow-sm">
      <h1 className="text-lg font-semibold">Dashboard</h1>
      <button
        className="md:hidden p-2 rounded hover:bg-gray-100"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu size={20} />
      </button>
    </header>
  );
}
