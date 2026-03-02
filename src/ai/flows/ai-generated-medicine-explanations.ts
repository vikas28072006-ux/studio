'use server';
/**
 * @fileOverview This file contains the Genkit flow for generating clear, concise, and accurate medicine explanations.
 *
 * - getMedicineExplanation - A function that handles the generation of medicine explanations.
 * - AiGeneratedMedicineExplanationInput - The input type for the getMedicineExplanation function.
 * - AiGeneratedMedicineExplanationOutput - The return type for the getMedicineExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiGeneratedMedicineExplanationInputSchema = z.object({
  medicineName: z.string().describe('The name of the pill or syrup.'),
});
export type AiGeneratedMedicineExplanationInput = z.infer<
  typeof AiGeneratedMedicineExplanationInputSchema
>;

const AiGeneratedMedicineExplanationOutputSchema = z.object({
  nameOfPill: z
    .string()
    .describe('The exact name of the medicine, as provided by the user.'),
  whyTakenCause: z
    .string()
    .describe(
      'A clear and concise explanation of why the medicine is taken, its primary purpose, or the condition it treats. Avoid medical jargon.'
    ),
  dosage: z
    .string()
    .describe(
      'The recommended dosage for adults, including quantity and frequency. If information is unavailable or highly variable, state "Consult a doctor for dosage information.".'
    ),
  prescribedTime: z
    .string()
    .describe(
      'The typical time or circumstances when the medicine is prescribed to be taken (e.g., "Morning", "After food", "Before bed", "As needed"). If information is unavailable or highly variable, state "Consult a doctor for timing information.".'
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
  prompt: `You are an expert medical information assistant. Your goal is to provide clear, concise, and accurate explanations for medicines, avoiding medical jargon so that a layperson can easily understand.

Based on the provided medicine name, provide the following details:
1.  **Name of the Pill:** Confirm the exact name of the medicine.
2.  **Why it is Taken / Cause:** Explain the primary purpose of the medicine, what condition it treats, or why it is prescribed. Keep it simple and easy to understand.
3.  **How Much Dosage is to be Taken:** Provide the typical adult dosage, including quantity and frequency. If specific dosage information is highly variable or requires a doctor's consultation, clearly state "Consult a doctor for dosage information."
4.  **At What Time it is Prescribed:** Indicate the general timing for taking the medicine (e.g., "Morning", "After food", "Before bed", "As needed"). If specific timing information is highly variable or requires a doctor's consultation, clearly state "Consult a doctor for timing information."

Ensure the information is accurate and trustworthy. If you cannot find reliable information for a specific medicine, indicate that in the 'whyTakenCause' field (e.g., "Information for this medicine is not readily available. Please consult a healthcare professional.").

Medicine Name: {{{medicineName}}}`,
});

const aiGeneratedMedicineExplanationFlow = ai.defineFlow(
  {
    name: 'aiGeneratedMedicineExplanationFlow',
    inputSchema: AiGeneratedMedicineExplanationInputSchema,
    outputSchema: AiGeneratedMedicineExplanationOutputSchema,
  },
  async input => {
    const {output} = await medicineExplanationPrompt(input);
    if (!output) {
      throw new Error('Failed to generate medicine explanation.');
    }
    return output;
  }
);
