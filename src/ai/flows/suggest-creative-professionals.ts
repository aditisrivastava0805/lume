'use server';

/**
 * @fileOverview An AI agent that suggests the best creative professionals for a brand's project.
 *
 * - suggestCreativeProfessionals - A function that suggests creative professionals based on project requirements and budget.
 * - SuggestCreativeProfessionalsInput - The input type for the suggestCreativeProfessionals function.
 * - SuggestCreativeProfessionalsOutput - The return type for the suggestCreativeProfessionals function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCreativeProfessionalsInputSchema = z.object({
  projectRequirements: z
    .string()
    .describe('Detailed requirements for the project, including skills needed, project goals, and desired outcomes.'),
  budget: z
    .string()
    .describe('The budget allocated for the project.'),
});
export type SuggestCreativeProfessionalsInput = z.infer<
  typeof SuggestCreativeProfessionalsInputSchema
>;

const SuggestCreativeProfessionalsOutputSchema = z.object({
  suggestedProfessionals: z
    .array(z.string())
    .describe(
      'A list of creative professionals who are the best fit for the project, based on their skills, experience, and portfolio.'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of why the suggested professionals are a good fit for the project, including their relevant skills and experience.'
    ),
});
export type SuggestCreativeProfessionalsOutput = z.infer<
  typeof SuggestCreativeProfessionalsOutputSchema
>;

export async function suggestCreativeProfessionals(
  input: SuggestCreativeProfessionalsInput
): Promise<SuggestCreativeProfessionalsOutput> {
  return suggestCreativeProfessionalsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCreativeProfessionalsPrompt',
  input: {schema: SuggestCreativeProfessionalsInputSchema},
  output: {schema: SuggestCreativeProfessionalsOutputSchema},
  prompt: `You are an AI assistant designed to suggest the best creative professionals for a brand's project.

Given the project requirements and budget, analyze the available talent pool and provide a list of suggested professionals, along with a brief explanation of why they are a good fit.

Project Requirements: {{{projectRequirements}}}
Budget: {{{budget}}}

Consider the skills, experience, and portfolio of each professional to ensure they align with the project's needs.

Output the suggested professionals as a list of names, and provide a short reasoning for each suggestion.
`,
});

const suggestCreativeProfessionalsFlow = ai.defineFlow(
  {
    name: 'suggestCreativeProfessionalsFlow',
    inputSchema: SuggestCreativeProfessionalsInputSchema,
    outputSchema: SuggestCreativeProfessionalsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
