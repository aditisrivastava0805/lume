'use client';

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';

// Dynamically import the PlannerBoard with SSR disabled.
const PlannerBoard = dynamic(() => import('./planner-board').then(mod => mod.PlannerBoard), {
  ssr: false,
  loading: () => (
    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 items-start">
        {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-4">
                <Skeleton className="h-6 w-3/4 mx-auto" />
                <Skeleton className="h-[500px] w-full" />
            </div>
        ))}
    </div>
  ),
});

export function PlannerClient() {
    // This is a common workaround for react-beautiful-dnd in React 18 Strict Mode.
    // We ensure the component only renders on the client after the initial mount.
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);

    return <>{isClient ? <PlannerBoard /> : null}</>;
}
