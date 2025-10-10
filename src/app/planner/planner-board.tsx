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
  Active,
  Over,
} from '@dnd-kit/core';
import { arrayMove, SortableContext } from '@dnd-kit/sortable';
import {
  tasks as initialTasks,
  Task,
  User,
  users,
} from '@/lib/placeholder-data';
import { PlannerColumn } from './planner-column';
import { TaskCard } from './task-card';
import { createPortal } from 'react-dom';

type TaskStatus =
  | 'Backlog'
  | 'First Changes'
  | 'Second Round'
  | 'Review'
  | 'Final Round'
  | 'Finished';

export type Column = {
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

export function PlannerBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [columns, setColumns] = useState<Column[]>(defaultCols);
  const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

  const [activeTask, setActiveTask] = useState<Task | null>(null);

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

  function onDragEnd(event: DragEndEvent) {
    setActiveTask(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveATask = active.data.current?.type === 'Task';
    if (!isActiveATask) return;

    setTasks((tasks) => {
      const activeIndex = tasks.findIndex((t) => t.id === activeId);
      const overIndex = tasks.findIndex((t) => t.id === overId);

      let newStatus: TaskStatus | undefined;

      const isOverAColumn = over.data.current?.type === 'Column';
      if (isOverAColumn) {
        newStatus = over.id as TaskStatus;
      }

      const isOverATask = over.data.current?.type === 'Task';
      if (isOverATask) {
        newStatus = tasks[overIndex].status;
      }
      
      if (newStatus && tasks[activeIndex].status !== newStatus) {
        tasks[activeIndex].status = newStatus;
        return arrayMove(tasks, activeIndex, activeIndex); 
      }
      
       if (isOverATask) {
        return arrayMove(tasks, activeIndex, overIndex);
      }

      return tasks;
    });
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

    // Handle dropping a task over another task
    if (isActiveATask && isOverATask) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        const overIndex = tasks.findIndex((t) => t.id === overId);

        if (tasks[activeIndex].status !== tasks[overIndex].status) {
          tasks[activeIndex].status = tasks[overIndex].status;
          return arrayMove(tasks, activeIndex, overIndex - 1);
        }

        return arrayMove(tasks, activeIndex, overIndex);
      });
    }

    const isOverAColumn = over.data.current?.type === 'Column';

    // Handle dropping a task over a column
    if (isActiveATask && isOverAColumn) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        tasks[activeIndex].status = overId as TaskStatus;
        return arrayMove(tasks, activeIndex, activeIndex);
      });
    }
  }

  return (
    <DndContext
      sensors={sensors}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
    >
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 items-start">
        {columns.map((col) => (
          <PlannerColumn
            key={col.id}
            column={col}
            tasks={tasks.filter((task) => task.status === col.id)}
          />
        ))}
      </div>
      {typeof document !== 'undefined' && createPortal(
        <DragOverlay>
          {activeTask && (
            <TaskCard task={activeTask} />
          )}
        </DragOverlay>,
        document.body
      )}
    </DndContext>
  );
}