'use client';

import * as React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { CowIcon } from './icons/CowIcon';
import { Home, BarChart2, LogOut, User } from 'lucide-react';
import { useAuth } from './AuthContext';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAdmin, user } = useAuth();

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/signin');
  };

  const menuItems = isAdmin
    ? [
        { href: '/admin', label: 'Dashboard', icon: BarChart2 },
      ]
    : [
        { href: '/', label: 'Classifier', icon: Home },
      ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarHeader>
            <div className="flex items-center space-x-2 p-2">
              <CowIcon className="h-8 w-8 text-primary" />
              <h1 className="text-xl font-bold">BreedWise</h1>
            </div>
          </SidebarHeader>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  onClick={() => router.push(item.href)}
                  isActive={router.pathname === item.href}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
          <SidebarFooter>
             <div className="flex items-center gap-2 p-2 border-t text-sm">
                <User className="w-4 h-4" />
                <span className="truncate">{user?.email}</span>
            </div>
            <Button variant="ghost" onClick={handleSignOut} className="w-full justify-start">
              <LogOut className="mr-2" />
              Sign Out
            </Button>
          </SidebarFooter>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1">
                {/* Header content can go here */}
            </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
