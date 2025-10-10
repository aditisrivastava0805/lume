'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  BadgeCheck,
  MessageSquare,
  PanelLeft,
  PieChart,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { CollabosphereIcon } from '../icons';

const navItems = [
  { href: '/', label: 'Projects', icon: Briefcase },
  { href: '/planner', label: 'Content Planner', icon: PieChart },
  {
    href: '/ai-suggester',
    label: 'AI Talent Suggestions',
    icon: Sparkles,
  },
  { href: '/collaboration', label: 'Collaboration', icon: MessageSquare },
  { href: '/profile', label: 'My Profile', icon: User },
];

const currentUser = users[0];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex h-12 items-center gap-2 px-2">
            <CollabosphereIcon className="size-8" />
            <div className="flex flex-col">
              <span className="text-lg font-semibold tracking-tighter text-sidebar-foreground">
                Collabosphere
              </span>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  className="w-full"
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
             <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/lume'} className="w-full bg-sidebar-foreground/5 border border-sidebar-border hover:bg-sidebar-foreground/10 text-sidebar-foreground">
                <Link href="/lume">
                  <BadgeCheck />
                  <span>LUME Agency Access</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold text-sidebar-foreground">
                {currentUser.name}
              </span>
              <span className="text-xs text-sidebar-foreground/70">
                {currentUser.role}
              </span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
