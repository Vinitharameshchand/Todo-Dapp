"use client";

import { useState, useEffect } from 'react';
import { Task } from '@/types/task';
import { blockchainService } from '@/lib/blockchain';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Trash2, Edit2, Check, X, Clock, Hash, Box, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [newTaskOpen, setNewTaskOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [processingTaskId, setProcessingTaskId] = useState<string | null>(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    setLoading(true);
    try {
      const loadedTasks = await blockchainService.getTasks();
      setTasks(loadedTasks);
    } catch (error) {
      console.error('Failed to load tasks:', error);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async () => {
    if (!newTitle.trim()) {
      toast.error('Please enter a title');
      return;
    }

    setProcessingTaskId('new');
    try {
      const receipt = await blockchainService.createTask(newTitle, newDescription);
      toast.success(`Task created! TX: ${receipt.hash.slice(0, 10)}...`);
      setNewTitle('');
      setNewDescription('');
      setNewTaskOpen(false);
      await loadTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create task');
    } finally {
      setProcessingTaskId(null);
    }
  };

  const handleUpdateTask = async (taskId: string, updates: Partial<Task>) => {
    setProcessingTaskId(taskId);
    try {
      const receipt = await blockchainService.updateTask(taskId, updates);
      toast.success(`Task updated! TX: ${receipt.hash.slice(0, 10)}...`);
      setEditingTask(null);
      await loadTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update task');
    } finally {
      setProcessingTaskId(null);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    setProcessingTaskId(taskId);
    try {
      const receipt = await blockchainService.deleteTask(taskId);
      toast.success(`Task deleted! TX: ${receipt.hash.slice(0, 10)}...`);
      await loadTasks();
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete task');
    } finally {
      setProcessingTaskId(null);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    await handleUpdateTask(task.id, { completed: !task.completed });
  };

  const truncateHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">My Tasks</h2>
          <p className="text-sm text-muted-foreground">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} on-chain
          </p>
        </div>
        
        <Dialog open={newTaskOpen} onOpenChange={setNewTaskOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-violet-500 hover:bg-violet-600">
              <Plus className="w-4 h-4" />
              New Task
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Task</DialogTitle>
              <DialogDescription>
                Add a new task to the blockchain. This will create a transaction.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Enter task title..."
                  disabled={processingTaskId === 'new'}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Enter task description..."
                  rows={4}
                  disabled={processingTaskId === 'new'}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setNewTaskOpen(false)}
                disabled={processingTaskId === 'new'}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCreateTask}
                disabled={processingTaskId === 'new'}
                className="gap-2"
              >
                {processingTaskId === 'new' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    Create Task
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-violet-500" />
        </div>
      ) : tasks.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 bg-violet-500/10 rounded-full">
              <Box className="w-8 h-8 text-violet-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">No tasks yet</h3>
              <p className="text-sm text-muted-foreground">
                Create your first on-chain task to get started
              </p>
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                layout
              >
                <Card className="p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="pt-1">
                      <Checkbox
                        checked={task.completed}
                        onCheckedChange={() => handleToggleComplete(task)}
                        disabled={processingTaskId === task.id}
                        className="data-[state=checked]:bg-violet-500 data-[state=checked]:border-violet-500"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className={`font-semibold ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                          {task.title}
                        </h3>
                        {task.completed && (
                          <Badge variant="outline" className="gap-1 bg-green-500/10 border-green-500/30 text-green-600">
                            <CheckCircle2 className="w-3 h-3" />
                            Done
                          </Badge>
                        )}
                      </div>
                      
                      {task.description && (
                        <p className={`text-sm mb-3 ${task.completed ? 'line-through text-muted-foreground' : 'text-muted-foreground'}`}>
                          {task.description}
                        </p>
                      )}
                      
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <Badge variant="secondary" className="gap-1 font-mono">
                          <Hash className="w-3 h-3" />
                          {truncateHash(task.transactionHash)}
                        </Badge>
                        <Badge variant="secondary" className="gap-1 font-mono">
                          <Box className="w-3 h-3" />
                          Block #{task.blockNumber}
                        </Badge>
                        <Badge variant="secondary" className="gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(task.createdAt)}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={processingTaskId === task.id}
                            onClick={() => {
                              setEditingTask(task);
                              setNewTitle(task.title);
                              setNewDescription(task.description);
                            }}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Task</DialogTitle>
                            <DialogDescription>
                              Update your task. This will create a new transaction.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Title</label>
                              <Input
                                value={newTitle}
                                onChange={(e) => setNewTitle(e.target.value)}
                                disabled={processingTaskId === task.id}
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium">Description</label>
                              <Textarea
                                value={newDescription}
                                onChange={(e) => setNewDescription(e.target.value)}
                                rows={4}
                                disabled={processingTaskId === task.id}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button
                              variant="outline"
                              onClick={() => setEditingTask(null)}
                              disabled={processingTaskId === task.id}
                            >
                              Cancel
                            </Button>
                            <Button
                              onClick={() => handleUpdateTask(task.id, {
                                title: newTitle,
                                description: newDescription,
                              })}
                              disabled={processingTaskId === task.id}
                            >
                              {processingTaskId === task.id ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                                  Updating...
                                </>
                              ) : (
                                'Update Task'
                              )}
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteTask(task.id)}
                        disabled={processingTaskId === task.id}
                        className="hover:bg-red-500/10 hover:text-red-500"
                      >
                        {processingTaskId === task.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
