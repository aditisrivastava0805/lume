import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ConsultationForm } from './consultation-form';
import { CheckCircle } from 'lucide-react';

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

        <Card className="border-primary/20 bg-accent/30">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">The LUME Advantage</CardTitle>
            <CardDescription>End-to-end creative solutions for ambitious brands.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              For verified brands with larger budgets, LUME provides an end-to-end creative solution. From strategy and concept development to execution and delivery, our elite team is here to bring your most ambitious projects to life.
            </p>
            <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Dedicated Creative Directors & Strategists</span>
                </li>
                 <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Full Project Management & Execution</span>
                </li>
                 <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Access to an Elite Network of Talent</span>
                </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
