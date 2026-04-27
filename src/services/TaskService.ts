import axios from 'axios';
import type { Task, CreateTaskInput } from '../types';
import { delay } from '../lib/utils';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Full-Stack Pattern: Axios Interceptors (Mirrors Backend Middleware)
apiClient.interceptors.request.use((config) => {
  // You can add Auth tokens here, or Global Logging
  console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    // Standardize successful responses
    return response;
  },
  (error) => {
    // Global Error Handling: Mirroring backend error catchers
    console.error('[API Error]', error.response?.status, error.message);
    if (error.response?.status === 401) {
      // Logic for redirecting to login
    }
    return Promise.reject(error);
  }
);

interface JsonPlaceholderTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

// In-memory store for mock API persistence during session
let mockTasks: Task[] = [];

// Full-Stack Pattern: Service Layer (Decouples UI from API implementation)
export const TaskService = {
  getTasks: async (): Promise<Task[]> => {
    await delay(800);
    
    // Initial fetch if store is empty
    if (mockTasks.length === 0) {
      const response = await apiClient.get<JsonPlaceholderTodo[]>('/todos?_limit=10');
      mockTasks = response.data.map((todo) => ({
        id: todo.id.toString(),
        title: todo.title,
        description: 'Automated task description from API',
        priority: (['Low', 'Medium', 'High'] as const)[Math.floor(Math.random() * 3)],
        completed: todo.completed,
        createdAt: new Date().toISOString(),
      }));
    }
    
    return [...mockTasks].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  createTask: async (task: CreateTaskInput): Promise<Task> => {
    await delay(1000);
    const newTask: Task = {
      ...task,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date().toISOString(),
    };
    mockTasks.unshift(newTask);
    return newTask;
  },

  toggleTask: async (id: string): Promise<void> => {
    await delay(500);
    mockTasks = mockTasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    );
  },

  deleteTask: async (id: string): Promise<void> => {
    await delay(500);
    mockTasks = mockTasks.filter(task => task.id !== id);
  },
};
