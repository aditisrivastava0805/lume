import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { NewChallengeForm } from './new-challenge-form';

export default function NewChallengePage() {
  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Post a New Challenge</CardTitle>
            <CardDescription className="text-base">
              Describe your creative needs and let our community of professionals pitch their ideas.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <NewChallengeForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
