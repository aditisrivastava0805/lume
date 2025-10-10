'use client';

import { useMemo } from 'react';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { Task } from '@/lib/placeholder-data';
import { Column } from './planner-board';
import { TaskCard } from './task-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

interface PlannerColumnProps {
  column: Column;
  tasks: Task[];
}

export function PlannerColumn({ column, tasks }: PlannerColumnProps) {
  const tasksIds = useMemo(() => {
    return tasks.map((task) => task.id);
  }, [tasks]);

  const { setNodeRef } = useSortable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
    disabled: true,
  });

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-headline text-lg font-semibold text-center">
        {column.title}
      </h2>
      <div
        ref={setNodeRef}
        className="bg-muted/50 rounded-lg p-4 flex flex-col gap-4 min-h-[500px]"
      >
        <SortableContext items={tasksIds}>
          {column.id === 'Backlog' && (
                <Card className="bg-background hover:bg-accent transition-colors">
                    <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Company Brief
                    </CardTitle>
                    </CardHeader>
                    <CardContent>
                    <CardDescription className="text-sm">
                        A document outlining the company's goals, target
                        audience, and brand guidelines.
                    </CardDescription>
                    </CardContent>
                </Card>
            )}
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}