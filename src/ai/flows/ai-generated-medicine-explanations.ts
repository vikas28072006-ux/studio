'use server';
/**
 * @fileOverview This file contains the Genkit flow for generating clear, concise, and accurate medicine explanations.
 * It now supports direct generation in multiple languages to ensure high-quality localized content.
 *
 * - getMedicineExplanation - A function that handles the generation of medicine explanations.
 * - AiGeneratedMedicineExplanationInput - The input type for the getMedicineExplanation function.
 * - AiGeneratedMedicineExplanationOutput - The return type for the getMedicineExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiGeneratedMedicineExplanationInputSchema = z.object({
  medicineName: z.string().describe('The name of the pill or syrup.'),
  language: z.string().optional().default('en').describe('The language to provide the explanation in (e.g., "en", "Hindi", "Telugu").'),
});
export type AiGeneratedMedicineExplanationInput = z.infer<
  typeof AiGeneratedMedicineExplanationInputSchema
>;

const AiGeneratedMedicineExplanationOutputSchema = z.object({
  nameOfPill: z
    .string()
    .describe('The exact name of the medicine.'),
  whyTakenCause: z
    .string()
    .describe(
      'A clear and concise explanation of why the medicine is taken, its primary purpose, or the condition it treats. Translate this into the requested language.'
    ),
  dosage: z
    .string()
    .describe(
      'The recommended dosage for adults. Translate this into the requested language.'
    ),
  prescribedTime: z
    .string()
    .describe(
      'The typical time or circumstances when the medicine is taken. Translate this into the requested language.'
    ),
});
export type AiGeneratedMedicineExplanationOutput = z.infer<
  typeof AiGeneratedMedicineExplanationOutputSchema
>;

export async function getMedicineExplanation(
  input: AiGeneratedMedicineExplanationInput
): Promise<AiGeneratedMedicineExplanationOutput> {
  return aiGeneratedMedicineExplanationFlow(input);
}

const medicineExplanationPrompt = ai.definePrompt({
  name: 'medicineExplanationPrompt',
  input: {schema: AiGeneratedMedicineExplanationInputSchema},
  output: {schema: AiGeneratedMedicineExplanationOutputSchema},
  prompt: `You are an expert medical information assistant. Your goal is to provide clear, concise, and accurate explanations for medicines in the requested language.

Language for response: {{{language}}}

Based on the provided medicine name, provide the following details IN THE REQUESTED LANGUAGE:
1.  **Name of the Pill**: The exact name of the medicine.
2.  **Why it is Taken / Cause**: Explain the primary purpose of the medicine. Keep it simple and easy to understand for a layperson.
3.  **How Much Dosage is to be Taken**: Provide the typical adult dosage. If information is unavailable, state "Consult a doctor".
4.  **At What Time it is Prescribed**: Indicate the general timing (e.g., "Morning", "After food").

IMPORTANT: You MUST write the content for 'whyTakenCause', 'dosage', and 'prescribedTime' in the target language ({{{language}}}).

Medicine Name: {{{medicineName}}}`,
});

const aiGeneratedMedicineExplanationFlow = ai.defineFlow(
  {
    name: 'aiGeneratedMedicineExplanationFlow',
    inputSchema: AiGeneratedMedicineExplanationInputSchema,
    outputSchema: AiGeneratedMedicineExplanationOutputSchema,
  },
  async input => {
    try {
      const {output} = await medicineExplanationPrompt(input);
      if (!output) {
        throw new Error('Failed to generate medicine explanation.');
      }
      return output;
    } catch (error: any) {
      if (error.message?.includes('429') || error.message?.includes('quota')) {
        throw new Error('QUOTA_EXCEEDED');
      }
      throw error;
    }
  }
);
