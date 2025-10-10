import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SuggestionForm } from './suggestion-form';

export default function AiSuggesterPage() {
  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-3xl">AI Creative Partner</CardTitle>
            <CardDescription className="text-base">
              Describe your project to get talent recommendations, or ask any creative question to brainstorm ideas, refine concepts, and get expert advice.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SuggestionForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
