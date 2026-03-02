'use server';
/**
 * @fileOverview Provides intelligent medicine search suggestions based on partial input or misspellings.
 *
 * - aiPoweredSearchSuggestions - A function that handles the medicine search suggestion process.
 * - AiPoweredSearchSuggestionsInput - The input type for the aiPoweredSearchSuggestions function.
 * - AiPoweredSearchSuggestionsOutput - The return type for the aiPoweredSearchSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiPoweredSearchSuggestionsInputSchema = z.object({
  query: z
    .string()
    .describe('Partial or misspelled medicine name provided by the user.'),
});
export type AiPoweredSearchSuggestionsInput = z.infer<
  typeof AiPoweredSearchSuggestionsInputSchema
>;

const AiPoweredSearchSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of up to 5 relevant medicine name suggestions.'),
});
export type AiPoweredSearchSuggestionsOutput = z.infer<
  typeof AiPoweredSearchSuggestionsOutputSchema
>;

export async function aiPoweredSearchSuggestions(
  input: AiPoweredSearchSuggestionsInput
): Promise<AiPoweredSearchSuggestionsOutput> {
  return aiPoweredSearchSuggestionsFlow(input);
}

const searchSuggestionsPrompt = ai.definePrompt({
  name: 'searchSuggestionsPrompt',
  input: {schema: AiPoweredSearchSuggestionsInputSchema},
  output: {schema: AiPoweredSearchSuggestionsOutputSchema},
  prompt: `You are an intelligent medical assistant specializing in medicine identification. A user is typing a partial medicine name or might have a misspelling. Your task is to provide up to 5 highly relevant and commonly known medicine name suggestions based on their input. Ensure the suggestions are accurate and reflect real, frequently used medicines.

Return the suggestions as a JSON object with a single key 'suggestions', which is an array of strings. Do not include any other text or formatting.

Partial medicine name: {{{query}}}`,
});

const aiPoweredSearchSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiPoweredSearchSuggestionsFlow',
    inputSchema: AiPoweredSearchSuggestionsInputSchema,
    outputSchema: AiPoweredSearchSuggestionsOutputSchema,
  },
  async input => {
    try {
      const {output} = await searchSuggestionsPrompt(input);
      return output!;
    } catch (error: any) {
      // Handle quota or other generation errors gracefully by returning empty suggestions
      console.error("Genkit Search Suggestions Flow Error:", error.message);
      return { suggestions: [] };
    }
  }
);
