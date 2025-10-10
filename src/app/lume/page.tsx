import { Button } from '@/components/ui/button';
import { BadgeCheck } from 'lucide-react';

export default function LumePage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-primary text-primary-foreground p-4">
      <div className="text-center max-w-2xl flex flex-col items-center">
        <BadgeCheck className="h-20 w-20 text-primary-foreground/80 mb-6" />
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">
          LUME
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-primary-foreground/80">
          Full-Service Creative Agency Access
        </p>
        <p className="mt-8 text-base md:text-lg max-w-lg leading-relaxed text-primary-foreground/70">
          For verified brands with larger budgets, LUME provides an end-to-end creative solution. From strategy and concept development to execution and delivery, our elite team of creative directors, designers, and strategists are here to bring your most ambitious projects to life.
        </p>
        <Button
          variant="secondary"
          size="lg"
          className="mt-12"
        >
          Request a Consultation
        </Button>
        <p className="mt-4 text-sm text-primary-foreground/50">
          Exclusive to verified members.
        </p>
      </div>
    </div>
  );
}
