'use client';

import Link from 'next/link';
import { Users, Sword, Calendar } from 'lucide-react';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'キャラクター一覧', href: '/characters', icon: Users },
  { name: '武器データ', href: '/weapons', icon: Sword },
  { name: '最新イベント', href: '/events', icon: Calendar },
  { name: 'PoE Wiki', href: 'https://www.poewiki.net/wiki/Path_of_Exile_Wiki', icon: Users },
  { name: 'PoEDB', href: 'https://poedb.tw/jp/', icon: Sword },
];

export default function Sidebar({ isOpen, onClose }: { isOpen?: boolean; onClose?: () => void }) {
  const pathname = usePathname();

  const sidebarContent = (
    <div className="flex h-full flex-col overflow-y-auto bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 px-3 py-4">
      <div className="mb-4 hidden md:block px-3">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">カテゴリ</h2>
      </div>
      <ul className="space-y-2 font-medium">
        {navItems.map((item) => {
          const isExternal = item.href.startsWith('http');
          const isActive = !isExternal && pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <li key={item.name}>
              <Link
                href={item.href}
                onClick={onClose}
                target={isExternal ? "_blank" : "_self"}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`flex items-center rounded-lg p-2 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 group ${
                  isActive ? 'bg-gray-100 dark:bg-gray-800' : ''
                }`}
              >
                <Icon
                  className={`h-5 w-5 text-gray-500 transition duration-75 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white ${
                    isActive ? 'text-gray-900 dark:text-white' : ''
                  }`}
                />
                <span className="ml-3">{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/50 dark:bg-gray-900/80 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar - Fixed for mobile, fixed for desktop */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 pt-16 transition-transform md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Sidebar"
      >
        {sidebarContent}
      </aside>
    </>
  );
}
