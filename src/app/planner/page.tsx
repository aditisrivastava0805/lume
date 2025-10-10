import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const PlannerBoard = dynamic(() => import('./planner-board').then(mod => mod.PlannerBoard), {
  ssr: false,
  loading: () => (
    <div className="p-4 md:p-6 lg:p-8">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 items-start">
            {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-4">
                    <Skeleton className="h-6 w-3/4 mx-auto" />
                    <Skeleton className="h-[500px] w-full" />
                </div>
            ))}
        </div>
    </div>
  ),
});


export default function PlannerPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">
        Content Planner
      </h1>
      <PlannerBoard />
    </div>
  );
}
