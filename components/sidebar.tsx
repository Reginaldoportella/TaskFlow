'use client';

import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Settings, 
  LogOut, 
  User,
  Activity,
  Calendar
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Separator } from './ui/separator';

export function Sidebar() {
  const { user, logout } = useAuth();
  
  return (
    <aside className="w-20 lg:w-64 border-r bg-card/50 backdrop-blur-xl h-screen sticky top-0 flex flex-col transition-all duration-300">
      {/* Logo */}
      <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-border/50">
        <div className="h-10 w-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
          <Activity className="h-6 w-6" />
        </div>
        <div className="hidden lg:block ml-3">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
            TaskFlow
          </h1>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-3 space-y-2">
        <NavItem icon={LayoutDashboard} label="Dashboard" active />
        <NavItem icon={CheckSquare} label="Minhas Tarefas" />
        <NavItem icon={Calendar} label="Calendário" />
        <NavItem icon={Settings} label="Configurações" />
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-3 mb-4 lg:mb-0 lg:p-2 lg:bg-secondary/50 lg:rounded-xl">
          <Avatar className="h-10 w-10 border-2 border-primary/20">
            <AvatarFallback className="bg-primary/10 text-primary">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="hidden lg:block overflow-hidden">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        <Button 
          variant="ghost" 
          className="w-full justify-center lg:justify-start text-muted-foreground hover:text-destructive gap-2 mt-2"
          onClick={logout}
        >
          <LogOut className="h-5 w-5" />
          <span className="hidden lg:inline">Sair</span>
        </Button>
      </div>
    </aside>
  );
}

function NavItem({ icon: Icon, label, active }: { icon: any, label: string, active?: boolean }) {
  return (
    <Button
      variant="ghost"
      className={cn(
        "w-full justify-center lg:justify-start gap-3 h-12 rounded-xl transition-all duration-300",
        active 
          ? "bg-primary/10 text-primary hover:bg-primary/20 shadow-[0_0_20px_-5px_rgba(var(--primary),0.3)]" 
          : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
      )}
    >
      <Icon className="h-5 w-5" />
      <span className="hidden lg:inline font-medium">{label}</span>
    </Button>
  );
}
