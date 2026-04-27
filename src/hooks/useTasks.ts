import { useQuery, useMutation, useQueryClient, useIsFetching } from '@tanstack/react-query';
import { TaskService } from '../services/TaskService';
import type { CreateTaskInput, Task } from '../types';
import { toast } from 'sonner';

export const useTasks = () => {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: TaskService.getTasks,
    // Full-Stack Pattern: Polling (Keep UI in sync with backend)
    refetchInterval: 30000, // Sync every 30 seconds
    staleTime: 10000, // Data is fresh for 10 seconds
  });
};

export const useIsGlobalFetching = () => {
  const isFetching = useIsFetching();
  return isFetching > 0;
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (task: CreateTaskInput) => TaskService.createTask(task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};

export const useToggleTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => TaskService.toggleTask(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(['tasks']);

      queryClient.setQueryData<Task[]>(['tasks'], (old) =>
        old?.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        )
      );

      return { previousTasks };
    },
    onError: (_err, _id, context) => {
      queryClient.setQueryData(['tasks'], context?.previousTasks);
      toast.error('Failed to update task');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => TaskService.deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
};
