// src/ai/flows/smart-specialist-recommendations.ts
'use server';

/**
 * @fileOverview A flow to suggest specialists for a given patient based on their description, using doctor profiles from Firestore.
 *
 * - smartSpecialistRecommendations - A function that handles the specialist suggestion process.
 * - SmartSpecialistRecommendationsInput - The input type for the smartSpecialistRecommendations function.
 * - SmartSpecialistRecommendationsOutput - The return type for the smartSpecialistRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartSpecialistRecommendationsInputSchema = z.object({
  patientDescription: z
    .string()
    .describe('A detailed description of the patient medical condition and history.'),
});

export type SmartSpecialistRecommendationsInput = z.infer<typeof SmartSpecialistRecommendationsInputSchema>;

const SmartSpecialistRecommendationsOutputSchema = z.object({
  suggestedSpecialists: z
    .array(z.string())
    .describe('A list of suggested medical specialists for the patient, incorporating doctors and their areas of focus from Firestore.'),
});

export type SmartSpecialistRecommendationsOutput = z.infer<typeof SmartSpecialistRecommendationsOutputSchema>;

export async function smartSpecialistRecommendations(input: SmartSpecialistRecommendationsInput): Promise<SmartSpecialistRecommendationsOutput> {
  return smartSpecialistRecommendationsFlow(input);
}

const smartSpecialistRecommendationsPrompt = ai.definePrompt({
  name: 'smartSpecialistRecommendationsPrompt',
  input: {schema: SmartSpecialistRecommendationsInputSchema},
  output: {schema: SmartSpecialistRecommendationsOutputSchema},
  prompt: `You are an AI assistant helping doctors find the most appropriate specialists for their patients.

  Given the following patient description, suggest a list of relevant medical specialists. Incorporate the doctors' area of focus from Firestore to generate the best possible list.
  The list should be comma separated, and each item should be a specific type of doctor, not a hospital name.

  Patient Description: {{{patientDescription}}}

  Suggested Specialists:`,
});

const smartSpecialistRecommendationsFlow = ai.defineFlow(
  {
    name: 'smartSpecialistRecommendationsFlow',
    inputSchema: SmartSpecialistRecommendationsInputSchema,
    outputSchema: SmartSpecialistRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await smartSpecialistRecommendationsPrompt(input);
    return output!;
  }
);
