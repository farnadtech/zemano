
'use client';

import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import {
  LayoutGrid,
  FolderKanban,
  MessageSquare,
  Wallet,
  ShieldAlert,
  UserCheck,
  Settings,
  LogOut,
  ShieldCheck as LogoIcon,
  FilePlus2
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './ui/button';
import { useEffect, useState } from 'react';

const baseMenuItems = [
  { href: '/dashboard', label: 'داشبورد', icon: LayoutGrid, roles: ['کارفرما', 'مجری'] },
  { href: '/dashboard/projects', label: 'پروژه‌ها', icon: FolderKanban, roles: ['کارفرما', 'مجری'] },
  { href: '/dashboard/projects/new', label: 'ایجاد پروژه', icon: FilePlus2, roles: ['کارفرما'] },
  { href: '/dashboard/messages', label: 'پیام‌ها', icon: MessageSquare, roles: ['کارفرما', 'مجری'] },
  { href: '/dashboard/wallet', label: 'کیف پول', icon: Wallet, roles: ['کارفرما', 'مجری'] },
  { href: '/dashboard/dispute', label: 'حل اختلاف', icon: ShieldAlert, roles: ['کارفرما', 'مجری'] },
  { href: '/dashboard/kyc', label: 'احراز هویت', icon: UserCheck, roles: ['کارفرما', 'مجری'] },
];


export function DashboardNav() {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserRole = async () => {
       try {
        const response = await fetch('/api/user-role');
        if (response.ok) {
            const data = await response.json();
            setUserRole(data.role || 'کارفرما');
        } else {
            setUserRole('کارفرما');
        }
       } catch (e) {
        setUserRole('کارفرما');
       }
    };
    fetchUserRole();
  }, []);

  if (userRole === null) {
    // You can return a loading state or skeleton here
    return null;
  }

  const menuItems = baseMenuItems.filter(item => item.roles.includes(userRole));

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <LogoIcon className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold">ضمانو</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Button
                asChild
                variant={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard') ? 'secondary' : 'ghost'}
                className="w-full justify-start"
              >
                <Link href={item.href}>
                  <item.icon className="h-4 w-4 ml-2" />
                  {item.label}
                </Link>
              </Button>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <Button variant="ghost" className="w-full justify-start">
            <Settings className="h-4 w-4 ml-2" />
            تنظیمات
        </Button>
        <Button asChild variant="ghost" className="w-full justify-start text-red-500 hover:text-red-500 hover:bg-red-500/10">
            <Link href="/login">
              <LogOut className="h-4 w-4 ml-2" />
              خروج
            </Link>
        </Button>
      </SidebarFooter>
    </>
  );
}
