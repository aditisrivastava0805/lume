'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { suggestCreativeProfessionals, SuggestCreativeProfessionalsOutput } from '@/ai/flows/suggest-creative-professionals';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, UserCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  projectRequirements: z.string().min(50, {
    message: 'Please provide detailed project requirements (at least 50 characters).',
  }),
  budget: z.string().min(1, {
    message: 'Please enter a budget.',
  }),
});

export function SuggestionForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestCreativeProfessionalsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectRequirements: '',
      budget: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await suggestCreativeProfessionals(values);
      setResult(response);
    } catch (e) {
      setError('An error occurred while generating suggestions. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="projectRequirements"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Project Requirements</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., 'We need a full brand identity design, including a logo, color palette, and typography guidelines for a new coffee brand targeting young professionals...'"
                    rows={8}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="budget"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Budget</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., '$5,000'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={loading} size="lg">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Get Suggestions
              </>
            )}
          </Button>
        </form>
      </Form>

      {result && (
        <div className="mt-12">
          <Separator />
          <div className="mt-8">
            <h2 className="font-headline text-2xl font-bold mb-4">AI-Powered Suggestions</h2>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCheck />
                  Suggested Professionals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="list-disc pl-5 space-y-2">
                  {result.suggestedProfessionals.map((prof, index) => (
                    <li key={index} className="font-semibold">{prof}</li>
                  ))}
                </ul>
                <div>
                    <h3 className="font-semibold text-lg mt-6 mb-2">Reasoning</h3>
                    <p className="text-muted-foreground">{result.reasoning}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
      
      {error && (
        <div className="mt-8 text-destructive">
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}
