'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Clock, FileText, Home, Menu, Receipt, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const items: NavItem[] = [
  { href: '/', label: '홈', icon: Home },
  { href: '/attendance', label: '출퇴근', icon: Clock },
  { href: '/payslip', label: '명세서', icon: Receipt },
  { href: '/contract', label: '계약서', icon: FileText },
  { href: '/menu', label: '더보기', icon: Menu },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="absolute inset-x-0 bottom-0 z-10 border-t border-slate-100 bg-white">
      <ul className="flex items-stretch justify-around px-1 py-2">
        {items.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-lg py-1 text-[11px] font-medium transition',
                  isActive ? 'text-blue-600' : 'text-slate-400',
                )}
              >
                <Icon className="h-6 w-6" strokeWidth={2} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
