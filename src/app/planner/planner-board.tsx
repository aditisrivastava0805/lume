'use client';

import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from 'react-beautiful-dnd';
import { tasks as initialTasks, Task } from '@/lib/placeholder-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import { useState } from 'react';

type TaskStatus =
  | 'Backlog'
  | 'First Changes'
  | 'Second Round'
  | 'Review'
  | 'Final Round'
  | 'Finished';

const columns: { title: string; status: TaskStatus }[] = [
  { title: 'Backlog', status: 'Backlog' },
  { title: 'First Changes', status: 'First Changes' },
  { title: 'Second Round of Changes', status: 'Second Round' },
  { title: 'Complete Review', status: 'Review' },
  { title: 'Last Round of Modifications', status: 'Final Round' },
  { title: 'Finished Product', status: 'Finished' },
];


// Helper function to reorder a list
const reorder = (list: Task[], startIndex: number, endIndex: number): Task[] => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);

  return result;
};


export function PlannerBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    if (!destination) {
      return;
    }
    
    const sourceColStatus = source.droppableId as TaskStatus;
    const destColStatus = destination.droppableId as TaskStatus;

    const sourceTasks = tasks.filter(t => t.status === sourceColStatus);
    const destTasks = tasks.filter(t => t.status === destColStatus);

    // Moving within the same column
    if (source.droppableId === destination.droppableId) {
       const reorderedTasks = reorder(
         sourceTasks,
         source.index,
         destination.index
       );
       const newTasks = tasks.filter(t => t.status !== sourceColStatus).concat(reorderedTasks);
       setTasks(newTasks);
    } else {
        // Moving to a different column
        const sourceTask = sourceTasks[source.index];
        
        const newSourceTasks = [...sourceTasks];
        newSourceTasks.splice(source.index, 1);

        const newDestTasks = [...destTasks];
        newDestTasks.splice(destination.index, 0, {...sourceTask, status: destColStatus });

        const remainingTasks = tasks.filter(t => t.status !== sourceColStatus && t.status !== destColStatus);
        
        setTasks([...remainingTasks, ...newSourceTasks, ...newDestTasks]);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 items-start">
        {columns.map((column) => (
          <Droppable droppableId={column.status} key={column.status}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex flex-col gap-4"
              >
                <h2 className="font-headline text-lg font-semibold text-center">
                  {column.title}
                </h2>
                <div className={`bg-muted/50 rounded-lg p-4 flex flex-col gap-4 min-h-[500px] transition-colors ${snapshot.isDraggingOver ? 'bg-accent' : ''}`}>
                  {column.status === 'Backlog' && (
                    <Card className="bg-background hover:bg-accent transition-colors cursor-pointer">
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
                  {tasks
                    .filter((task) => task.status === column.status)
                    .map((task, index) => (
                      <Draggable
                        key={task.id}
                        draggableId={task.id}
                        index={index}
                      >
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <Card className={`w-full hover:bg-accent transition-colors cursor-pointer ${snapshot.isDragging ? 'shadow-lg' : ''}`}>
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
                        )}
                      </Draggable>
                    ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}
