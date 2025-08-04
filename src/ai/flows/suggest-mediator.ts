'use server';

/**
 * @fileOverview AI tool to suggest mediators from a pre-vetted list.
 *
 * - suggestMediator - A function that handles the mediator suggestion process.
 * - SuggestMediatorInput - The input type for the suggestMediator function.
 * - SuggestMediatorOutput - The return type for the suggestMediator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMediatorInputSchema = z.object({
  disputeDetails: z
    .string()
    .describe('Details of the dispute, including the project description, the issues, and any relevant communications.'),
  clientPreferences: z.string().optional().describe('Any preferences the client has for the mediator.'),
  freelancerPreferences: z.string().optional().describe('Any preferences the freelancer has for the mediator.'),
});
export type SuggestMediatorInput = z.infer<typeof SuggestMediatorInputSchema>;

const SuggestMediatorOutputSchema = z.object({
  mediatorSuggestion: z.string().describe('The name and a brief description of the suggested mediator.'),
  reasoning: z.string().describe('The reasoning behind the mediator suggestion, based on the dispute details and preferences.'),
});
export type SuggestMediatorOutput = z.infer<typeof SuggestMediatorOutputSchema>;

export async function suggestMediator(input: SuggestMediatorInput): Promise<SuggestMediatorOutput> {
  return suggestMediatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMediatorPrompt',
  input: {schema: SuggestMediatorInputSchema},
  output: {schema: SuggestMediatorOutputSchema},
  prompt: `You are an AI assistant that suggests mediators for disputes between clients and freelancers on the Zemano platform.

  Given the details of the dispute, the client's preferences, and the freelancer's preferences, suggest a mediator from the following pre-vetted list:

  - Mediator A: Expertise in contract law, high success rate in disputes involving payment disagreements.
  - Mediator B: Expertise in intellectual property, high success rate in disputes involving copyright infringement.
  - Mediator C: Expertise in software development, high success rate in disputes involving code quality.
  - Mediator D: Expertise in marketing, high success rate in disputes involving campaign performance.

  Dispute Details: {{{disputeDetails}}}
  Client Preferences: {{{clientPreferences}}}
  Freelancer Preferences: {{{freelancerPreferences}}}

  Based on the information above, suggest the most suitable mediator and explain your reasoning.

  {{#json}}
  { mediatorSuggestion: string, reasoning: string }
  {{/json}}
  `,
});

const suggestMediatorFlow = ai.defineFlow(
  {
    name: 'suggestMediatorFlow',
    inputSchema: SuggestMediatorInputSchema,
    outputSchema: SuggestMediatorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
