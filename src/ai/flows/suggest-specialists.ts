// src/ai/flows/suggest-specialists.ts
'use server';

/**
 * @fileOverview A flow to suggest specialists for a given patient based on their description.
 *
 * - suggestSpecialists - A function that handles the specialist suggestion process.
 * - SuggestSpecialistsInput - The input type for the suggestSpecialists function.
 * - SuggestSpecialistsOutput - The return type for the suggestSpecialists function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSpecialistsInputSchema = z.object({
  patientDescription: z
    .string()
    .describe('A detailed description of the patient medical condition and history.'),
});

export type SuggestSpecialistsInput = z.infer<typeof SuggestSpecialistsInputSchema>;

const SuggestSpecialistsOutputSchema = z.object({
  suggestedSpecialists: z
    .array(z.string())
    .describe('A list of suggested medical specialists for the patient.'),
});

export type SuggestSpecialistsOutput = z.infer<typeof SuggestSpecialistsOutputSchema>;

export async function suggestSpecialists(input: SuggestSpecialistsInput): Promise<SuggestSpecialistsOutput> {
  return suggestSpecialistsFlow(input);
}

const suggestSpecialistsPrompt = ai.definePrompt({
  name: 'suggestSpecialistsPrompt',
  input: {schema: SuggestSpecialistsInputSchema},
  output: {schema: SuggestSpecialistsOutputSchema},
  prompt: `You are an AI assistant helping doctors find the most appropriate specialists for their patients.

  Given the following patient description, suggest a list of relevant medical specialists.  The list should be comma separated, and each item should be a specific type of doctor, not a hospital name.

  Patient Description: {{{patientDescription}}}

  Suggested Specialists:`,
});

const suggestSpecialistsFlow = ai.defineFlow(
  {
    name: 'suggestSpecialistsFlow',
    inputSchema: SuggestSpecialistsInputSchema,
    outputSchema: SuggestSpecialistsOutputSchema,
  },
  async input => {
    const {output} = await suggestSpecialistsPrompt(input);
    return output!;
  }
);
