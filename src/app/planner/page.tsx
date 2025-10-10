import { PlannerClient } from './planner-client';

export default function PlannerPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <h1 className="font-headline text-3xl font-bold tracking-tight">
        Content Planner
      </h1>
      <PlannerClient />
    </div>
  );
}
