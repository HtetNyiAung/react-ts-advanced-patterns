import { useTasks } from '../../../hooks/useTasks';
import { Card, CardContent } from '../../../components/ui/Card';
import { CheckCircle2, ListTodo, AlertCircle } from 'lucide-react';

export const TaskStats = () => {
  const { data: tasks } = useTasks();

  const stats = {
    total: tasks?.length || 0,
    completed: tasks?.filter(t => t.completed).length || 0,
    high: tasks?.filter(t => t.priority === 'High' && !t.completed).length || 0,
  };

  const items = [
    { label: 'Total Tasks', value: stats.total, icon: ListTodo, color: 'text-primary' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'text-emerald-500' },
    { label: 'High Priority', value: stats.high, icon: AlertCircle, color: 'text-destructive' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((item) => (
        <Card key={item.label} className="bg-card/50 backdrop-blur-sm border-primary/10">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{item.label}</p>
              <h3 className="text-2xl font-bold mt-1">{item.value}</h3>
            </div>
            <item.icon className={`h-8 w-8 ${item.color} opacity-80`} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
