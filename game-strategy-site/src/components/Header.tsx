'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';

export default function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg md:hidden focus:outline-none"
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900 dark:text-white truncate">
            Path of Exile 攻略まとめ
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Additional header items like search or profile can go here */}
        <span className="text-xs text-gray-500 hidden sm:block">Unofficial Strategy Guide</span>
      </div>
    </header>
  );
}
