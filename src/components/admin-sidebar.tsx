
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
  Users,
  ShieldAlert,
  Settings,
  LogOut,
  ShieldCheck as LogoIcon,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './ui/button';

const menuItems = [
  { href: '/admin/dashboard', label: 'داشبورد', icon: LayoutGrid },
  { href: '/admin/users', label: 'کاربران', icon: Users },
  { href: '/admin/kyc', label: 'احراز هویت', icon: ShieldAlert },
];


export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <LogoIcon className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold">پنل ادمین ضمانو</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Button
                asChild
                variant={pathname.startsWith(item.href) ? 'secondary' : 'ghost'}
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
