import { ConsultationForm } from './consultation-form';

export default function LumePage() {
  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8 bg-muted/20">
      <div className="max-w-3xl mx-auto space-y-8">
         <div className="text-center">
            <h1 className="font-headline text-5xl md:text-6xl font-bold tracking-tight">
              LUME
            </h1>
            <p className="mt-2 text-xl md:text-2xl text-muted-foreground">
              Full-Service Creative Agency Access
            </p>
         </div>

        <div className="p-8 bg-background rounded-lg border">
          <ConsultationForm />
        </div>

        <div className="text-center">
           <p className="mt-8 text-base md:text-lg max-w-xl mx-auto leading-relaxed text-muted-foreground">
              For verified brands with larger budgets, LUME provides an end-to-end creative solution. From strategy and concept development to execution and delivery, our elite team of creative directors, designers, and strategists are here to bring your most ambitious projects to life.
            </p>
             <p className="mt-4 text-sm text-muted-foreground/80">
              Exclusive to verified members.
            </p>
        </div>
      </div>
    </div>
  );
}
