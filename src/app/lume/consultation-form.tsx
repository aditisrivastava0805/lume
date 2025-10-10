'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Send, CheckCircle } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Please enter your name.' }),
  companyName: z
    .string()
    .min(2, { message: 'Please enter your company name.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  projectDetails: z
    .string()
    .min(30, { message: 'Please provide some details about your project.' }),
  budget: z.string().min(1, { message: 'Please enter an estimated budget.' }),
  brandIdentity: z
    .string()
    .min(10, { message: 'Please tell us a bit about your brand.' }),
  endGoal: z
    .string()
    .min(10, { message: 'Please describe your project\'s end goal.' }),
  extraInfo: z.string().optional(),
});

export function ConsultationForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      companyName: '',
      email: '',
      projectDetails: '',
      budget: '',
      brandIdentity: '',
      endGoal: '',
      extraInfo: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log(values);
    setLoading(false);
    setSubmitted(true);
    toast({
      title: 'Request Submitted!',
      description: 'Our team will get back to you within 2 business days.',
    });
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
        <p className="text-muted-foreground">
          Your consultation request has been sent. We're excited to learn more
          about your project and will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="font-headline text-3xl font-bold text-center">Request a Consultation</h2>
        <div className="grid md:grid-cols-2 gap-6">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Jane Doe" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Company Name</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Acme Inc." {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email Address</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., you@company.com"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="brandIdentity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Who is your brand?</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe your brand's personality, target audience, and values..."
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="endGoal"
          render={({ field }) => (
            <FormItem>
              <FormLabel>What is your end goal?</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="What does success look like for this project? e.g., Increase sales by 30%, grow social media following..."
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="projectDetails"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Tell us about your project</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g., We're looking for a complete brand overhaul and a new e-commerce website..."
                  rows={5}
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
              <FormLabel>Estimated Budget</FormLabel>
              <FormControl>
                <Input placeholder="e.g., $50,000+" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="extraInfo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Anything else? (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any other details, links, or documents you'd like to share?"
                  rows={3}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={loading} size="lg" className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="mr-2 h-4 w-4" />
              Send Request
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
