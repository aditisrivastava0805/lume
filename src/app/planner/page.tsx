import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { tasks } from '@/lib/placeholder-data';
import { FileText } from 'lucide-react';

const columns = [
  { title: 'Backlog', status: 'Backlog' },
  { title: 'First Changes', status: 'First Changes' },
  { title: 'Second Round of Changes', status: 'Second Round' },
  { title: 'Complete Review', status: 'Review' },
  { title: 'Last Round of Modifications', status: 'Final Round' },
  { title: 'Finished Product', status: 'Finished' },
] as const;

export default function PlannerPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">
        Content Planner
      </h1>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 items-start">
        {columns.map((column) => (
          <div key={column.status} className="flex flex-col gap-4">
            <h2 className="font-headline text-lg font-semibold text-center">{column.title}</h2>
            <div className="bg-muted/50 rounded-lg p-4 flex flex-col gap-4 min-h-[500px]">
              {column.status === 'Backlog' && (
                <Card className="bg-background">
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <FileText className="h-4 w-4"/>
                      Company Brief
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      A document outlining the company's goals, target audience, and brand guidelines.
                    </CardDescription>
                  </CardContent>
                </Card>
              )}
              {tasks
                .filter((task) => task.status === column.status)
                .map((task) => (
                  <Card key={task.id} className="w-full">
                    <CardHeader>
                      <CardTitle className="text-base">{task.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{task.project}</p>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
