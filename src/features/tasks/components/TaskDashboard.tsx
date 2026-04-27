import { TaskForm } from './TaskForm';
import { TaskList } from './TaskList';
import { DashboardHeader } from './DashboardHeader';
import { TaskFilters } from './TaskFilters';
import { TaskStats } from './TaskStats';
import { BulkActions } from './BulkActions';

export const TaskDashboard = () => {
  return (
    <div className="max-w-3xl mx-auto py-10 px-4 space-y-8">
      <DashboardHeader />

      <TaskStats />

      <section className="space-y-6">
        <TaskFilters />

        <div className="grid gap-8">
          <div>
            <h2 className="text-lg font-semibold mb-4">Create New Task</h2>
            <TaskForm />
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">My Tasks</h2>
              <BulkActions />
            </div>
            <TaskList />
          </div>
        </div>
      </section>
    </div>
  );
};
