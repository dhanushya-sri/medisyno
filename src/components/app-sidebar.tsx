'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  LogOut,
  ChevronLeft,
  Menu,
} from 'lucide-react';
import { Logo } from './logo';
import { Button } from './ui/button';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useState, useEffect } from 'react';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/patients', icon: Users, label: 'Patients' },
  { href: '/doctors', icon: Stethoscope, label: 'Doctors', role: 'admin' },
];

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const NavLink = ({ item }: { item: typeof navItems[0] }) => {
    const isActive = pathname.startsWith(item.href);
    const linkContent = (
      <>
        <item.icon className={cn("h-5 w-5 shrink-0", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
        <span className={cn("truncate", isCollapsed && "hidden")}>{item.label}</span>
      </>
    );

    return (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Link
              href={item.href}
              onClick={() => isMobile && setIsMobileMenuOpen(false)}
              className={cn(
                "group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted",
                isCollapsed && "justify-center"
              )}
            >
              {linkContent}
            </Link>
          </TooltipTrigger>
          {isCollapsed && (
            <TooltipContent side="right">
              {item.label}
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
    );
  };
  
  const sidebarContent = (
    <>
      <div className={cn("flex items-center p-4", isCollapsed ? 'justify-center' : 'justify-between')}>
        {!isCollapsed && <Logo />}
        {!isMobile && (
          <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(!isCollapsed)} className="h-8 w-8">
            <ChevronLeft className={cn("h-4 w-4 transition-transform", isCollapsed && "rotate-180")} />
          </Button>
        )}
      </div>
      <nav className="flex-1 space-y-2 px-4">
        {navItems.map((item) => 
          (!item.role || item.role === user?.role) && <NavLink key={item.href} item={item} />
        )}
      </nav>
      <div className="mt-auto border-t p-4">
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={handleLogout} variant="ghost" className={cn("w-full justify-start gap-3", isCollapsed && "justify-center")}>
                  <LogOut className="h-5 w-5 text-muted-foreground" />
                  <span className={cn(isCollapsed && "hidden")}>Logout</span>
              </Button>
            </TooltipTrigger>
            {isCollapsed && <TooltipContent side="right">Logout</TooltipContent>}
          </Tooltip>
        </TooltipProvider>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background px-4 md:hidden">
          <Logo />
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="h-6 w-6" />
          </Button>
        </header>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="fixed inset-y-0 left-0 z-50 h-full w-72 max-w-[calc(100vw-4rem)] animate-in slide-in-from-left-full duration-300 border-r bg-background" onClick={(e) => e.stopPropagation()}>
                {sidebarContent}
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <aside className={cn("hidden md:flex flex-col border-r bg-background transition-[width]", isCollapsed ? 'w-20' : 'w-64')}>
      {sidebarContent}
    </aside>
  );
}

// Need to import auth for signOut
import { auth } from '@/lib/firebase/config';
