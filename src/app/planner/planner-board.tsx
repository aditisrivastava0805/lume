'use client';

import { useState, useMemo } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import { SortableContext, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  tasks as initialTasks,
  Task,
} from '@/lib/placeholder-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import { createPortal } from 'react-dom';

type TaskStatus =
  | 'Backlog'
  | 'First Changes'
  | 'Second Round'
  | 'Review'
  | 'Final Round'
  | 'Finished';
  
type Column = {
  id: TaskStatus;
  title: string;
};

const defaultCols: Column[] = [
  { id: 'Backlog', title: 'Backlog' },
  { id: 'First Changes', title: 'First Changes' },
  { id: 'Second Round', title: 'Second Round of Changes' },
  { id: 'Review', title: 'Complete Review' },
  { id: 'Final Round', title: 'Last Round of Modifications' },
  { id: 'Finished', title: 'Finished Product' },
];

function TaskCard({ task }: { task: Task }) {
    const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="w-full p-1 opacity-50"
      >
        <Card className="w-full border-2 border-primary cursor-grabbing">
             <CardHeader>
                <CardTitle className="text-base">
                  {task.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {task.project}
                </p>
              </CardContent>
        </Card>
      </div>
    );
  }

  return (
     <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
        <Card className="w-full hover:bg-accent transition-colors cursor-grab">
          <CardHeader>
            <CardTitle className="text-base">
              {task.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {task.project}
            </p>
          </CardContent>
        </Card>
    </div>
  );
}


function PlannerColumn({ column, tasks }: { column: Column, tasks: Task[] }) {
    const tasksIds = useMemo(() => {
        return tasks.map((task) => task.id);
    }, [tasks]);

    const { setNodeRef } = useSortable({
        id: column.id,
        data: {
        type: 'Column',
        column,
        },
    });

  return (
    <div
      ref={setNodeRef}
      className="flex flex-col gap-4"
    >
        <h2 className="font-headline text-lg font-semibold text-center">
            {column.title}
        </h2>
        <div className="bg-muted/50 rounded-lg p-4 flex flex-col gap-4 min-h-[500px]">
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
            {tasks.map(task => (
                <TaskCard key={task.id} task={task} />
            ))}
            </SortableContext>
        </div>
    </div>
  );
}

export function PlannerBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const columns = useMemo(() => defaultCols, []);
  const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
      },
    })
  );

  function onDragStart(event: DragStartEvent) {
    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task);
      return;
    }
  }

  function onDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveATask = active.data.current?.type === 'Task';
    const isOverATask = over.data.current?.type === 'Task';

    if (!isActiveATask) return;

    // Im dropping a Task over another Task
    if (isActiveATask && isOverATask) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        const overIndex = tasks.findIndex((t) => t.id === overId);
        
        if (tasks[activeIndex].status !== tasks[overIndex].status) {
           tasks[activeIndex].status = tasks[overIndex].status;
        }

        const newTasks = [...tasks];
        const [removed] = newTasks.splice(activeIndex, 1);
        newTasks.splice(overIndex, 0, removed);
        return newTasks;
      });
    }

    const isOverAColumn = over.data.current?.type === 'Column';

    // Im dropping a Task over a column
    if (isActiveATask && isOverAColumn) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        tasks[activeIndex].status = overId as TaskStatus;
        
        const newTasks = [...tasks];
        const [removed] = newTasks.splice(activeIndex, 1);
        // Add to the end of the array to ensure it's placed correctly in the new column
        newTasks.push(removed); 
        return newTasks;
      });
    }
  }

  function onDragEnd(event: DragEndEvent) {
    setActiveTask(null);
  }

  return (
     <DndContext
      sensors={sensors}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 items-start">
        <SortableContext items={columnsId}>
            {columns.map((col) => (
                <PlannerColumn
                    key={col.id}
                    column={col}
                    tasks={tasks.filter((task) => task.status === col.id)}
                />
            ))}
        </SortableContext>
      </div>

       {typeof document !== 'undefined' && createPortal(
        <DragOverlay>
          {activeTask && (
             <div className="w-full p-1">
                <Card className="w-full border-2 border-primary cursor-grabbing">
                    <CardHeader>
                        <CardTitle className="text-base">
                        {activeTask.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">
                        {activeTask.project}
                        </p>
                    </CardContent>
                </Card>
            </div>
          )}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
}
