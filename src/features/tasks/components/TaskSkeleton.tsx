export const TaskSkeleton = () => {
  return (
    <div className="flex items-center justify-between p-4 border rounded-xl bg-card/50 animate-pulse">
      <div className="flex items-center gap-3 w-full">
        <div className="h-5 w-5 rounded-full bg-muted" />
        <div className="space-y-2 w-full">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-3 bg-muted rounded w-1/2" />
        </div>
      </div>
      <div className="h-6 w-16 bg-muted rounded-full ml-4" />
    </div>
  );
};

export const TaskListSkeleton = () => {
  return (
    <div className="space-y-3 mt-6">
      {[...Array(5)].map((_, i) => (
        <TaskSkeleton key={i} />
      ))}
    </div>
  );
};
