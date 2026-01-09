'use client';

import { Task } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Trash2, Edit, MoreVertical, Paperclip, MessageSquare } from 'lucide-react';
import { formatDate, isDatePast } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const priorityConfig = {
  LOW: { color: 'bg-emerald-500', label: 'Baixa', badge: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' },
  MEDIUM: { color: 'bg-amber-500', label: 'Média', badge: 'bg-amber-500/10 text-amber-500 border-amber-500/20' },
  HIGH: { color: 'bg-rose-500', label: 'Alta', badge: 'bg-rose-500/10 text-rose-500 border-rose-500/20' },
};

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const isPastDue = task.dueDate && isDatePast(task.dueDate);
  const priority = priorityConfig[task.priority as keyof typeof priorityConfig] || priorityConfig.LOW;

  return (
    <Card className="group relative border border-border/50 bg-card/40 backdrop-blur-sm hover:border-primary/50 hover:shadow-[0_0_20px_-10px_rgba(var(--primary),0.3)] transition-all duration-300">
      {/* Priority Indicator Line */}
      <div className={cn("absolute left-0 top-0 bottom-0 w-1 rounded-l-lg", priority.color)} />
      
      <CardContent className="p-4 pl-5 space-y-3">
        {/* Header: Badges & Menu */}
        <div className="flex items-start justify-between">
          <Badge variant="outline" className={cn("text-[10px] font-medium border uppercase tracking-wider h-5", priority.badge)}>
            {priority.label}
          </Badge>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 text-muted-foreground hover:text-foreground">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[160px]">
              <DropdownMenuItem onClick={() => onEdit(task)}>
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDelete(task.id)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Excluir
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Title */}
        <div>
          <h3 className="font-semibold text-sm leading-tight text-foreground/90 group-hover:text-primary transition-colors">
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        {/* Footer: Meta & Users */}
        <div className="flex items-center justify-between pt-2 border-t border-border/30">
          <div className="flex items-center gap-3">
             {/* Mock meta icons commonly seen in Kanban cards */}
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
               <Paperclip className="h-3 w-3" />
               <span>2</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
               <MessageSquare className="h-3 w-3" />
               <span>4</span>
            </div>
          </div>

          <div className="flex -space-x-2">
             {/* Mock avatars for visual fidelity to "model" */}
            <Avatar className="h-6 w-6 border-2 border-card">
               <AvatarFallback className="text-[10px] bg-sky-500/20 text-sky-500">JD</AvatarFallback>
            </Avatar>
            <Avatar className="h-6 w-6 border-2 border-card">
               <AvatarFallback className="text-[10px] bg-purple-500/20 text-purple-500">TS</AvatarFallback>
            </Avatar>
          </div>
        </div>
        
        {/* Date if applicable */}
        {task.dueDate && (
          <div className={cn(
            "flex items-center gap-1.5 text-xs mt-2 font-medium",
            isPastDue ? "text-rose-400" : "text-slate-400"
          )}>
            <Clock className="h-3 w-3" />
            <span>{formatDate(task.dueDate)}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

