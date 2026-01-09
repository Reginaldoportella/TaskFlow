'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useApi } from '@/hooks/use-api';
import { Task, TasksResponse } from '@/types';
import { Sidebar } from '@/components/sidebar'; 
import { TaskCard } from '@/components/task-card';
import { TaskModal } from '@/components/task-modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const api = useApi();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchQuery) params.append('search', searchQuery);
      if (filterPriority) params.append('priority', filterPriority);
      if (filterStatus) params.append('status', filterStatus);

      const data: TasksResponse = await api.get(`/api/tasks?${params.toString()}`);
      setTasks(data.tasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  }, [api, searchQuery, filterPriority, filterStatus]);

  useEffect(() => {
    if (!authLoading) {
      fetchTasks();
    }
  }, [authLoading, fetchTasks]);

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Tem certeza que deseja deletar esta tarefa?')) return;

    try {
      await api.del(`/api/tasks/${taskId}`);
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTask(null);
  };

  const handleTaskSuccess = () => {
    fetchTasks();
  };

  const handleMoveTask = async (taskId: string, newStatus: 'TODO' | 'DOING' | 'DONE') => {
    try {
      await api.patch(`/api/tasks/${taskId}/status`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error('Error moving task:', error);
    }
  };

  const getTasksByStatus = (status: 'TODO' | 'DOING' | 'DONE') => {
    return tasks.filter((task) => task.status === status);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="flex flex-col items-center gap-4">
           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
           <p className="text-muted-foreground animate-pulse">Carregando seus projetos...</p>
        </div>
      </div>
    );
  }

  const columns = [
    { id: 'TODO', title: 'A Fazer', color: 'bg-blue-500', border: 'border-blue-500/20' },
    { id: 'DOING', title: 'Em Progresso', color: 'bg-amber-500', border: 'border-amber-500/20' },
    { id: 'DONE', title: 'Concluído', color: 'bg-emerald-500', border: 'border-emerald-500/20' },
  ] as const;

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Background Gradient & Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary/20 opacity-20 blur-[100px]"></div>
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden relative z-10">
        
        {/* Header Section */}
        <header className="px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 bg-background/50 backdrop-blur-md z-10">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Bem-vindo de volta, {user?.name?.split(' ')[0]} 👋
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative w-full md:w-64 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="Pesquisar tarefas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-secondary/50 border-transparent hover:bg-secondary/80 focus:bg-background transition-all rounded-xl"
              />
            </div>
            
            <Button onClick={() => setShowModal(true)} size="lg" className="rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">
              <Plus className="h-5 w-5 mr-1" />
              <span className="hidden md:inline">Nova Tarefa</span>
            </Button>
          </div>
        </header>

        {/* Filters & Actions Bar */}
        <div className="px-8 py-4 flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
             <div className="flex items-center gap-2"> 
                <Button variant="outline" size="sm" className="rounded-lg h-9 border-dashed text-muted-foreground hover:text-foreground">
                   <SlidersHorizontal className="h-4 w-4 mr-2" />
                   Filtros
                </Button>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="rounded-lg h-9 bg-card">
                      Prioridade
                      <ChevronDown className="h-3 w-3 ml-2 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setFilterPriority('')}>Todas</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterPriority('HIGH')}>Alta</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterPriority('MEDIUM')}>Média</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setFilterPriority('LOW')}>Baixa</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {(filterPriority || searchQuery) && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => { setSearchQuery(''); setFilterPriority(''); }}
                    className="h-9 px-2 text-muted-foreground hover:text-destructive"
                  >
                    Limpar
                  </Button>
                )}
             </div>
        </div>

        {/* Kanban Board Area */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden px-8 pb-8">
          <div className="h-full flex gap-6 min-w-max">
            
            {columns.map((column) => {
              const columnTasks = getTasksByStatus(column.id);
              return (
                <div key={column.id} className="w-[350px] flex flex-col h-full rounded-2xl bg-secondary/20 border border-white/5 backdrop-blur-sm overflow-hidden">
                  
                  {/* Column Header */}
                  <div className={cn("px-4 py-3 border-b flex items-center justify-between", column.border)}>
                    <div className="flex items-center gap-2">
                       <span className={cn("w-2 h-2 rounded-full", column.color)} />
                       <h2 className="font-semibold text-sm tracking-wide uppercase text-muted-foreground">{column.title}</h2>
                    </div>
                    <Badge variant="secondary" className="bg-background/80 text-foreground font-mono">
                      {columnTasks.length}
                    </Badge>
                  </div>

                  {/* Tasks Container */}
                  <div className="flex-1 p-3 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-secondary/50">
                    {columnTasks.length === 0 ? (
                      <div className="h-32 m-2 border-2 border-dashed border-border/50 rounded-xl flex flex-col items-center justify-center text-muted-foreground/50">
                        <p className="text-xs font-medium">Sem tarefas</p>
                      </div>
                    ) : (
                      columnTasks.map((task) => (
                        <div key={task.id} className="relative z-0">
                           <TaskCard
                              task={task}
                              onEdit={handleEditTask}
                              onDelete={handleDeleteTask}
                            />
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
            
            {/* Add Column Button (Model-like placeholder) */}
            <div className="w-[350px] h-[100px] border-2 border-dashed border-border/40 rounded-2xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
               <div className="flex items-center gap-2 font-medium">
                  <Plus className="h-5 w-5" />
                  Nova Coluna
               </div>
            </div>

          </div>
        </div>

      </main>

      {/* Task Modal */}
      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={handleCloseModal}
          onSuccess={handleTaskSuccess}
        />
      )}
    </div>
  );
}

