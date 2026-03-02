'use server';
/**
 * @fileOverview This file provides a Genkit flow for dynamic multi-language translation.
 *
 * - translateContent - A function that handles the translation of given text into a target language.
 * - DynamicMultiLanguageTranslationInput - The input type for the translateContent function.
 * - DynamicMultiLanguageTranslationOutput - The return type for the translateContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DynamicMultiLanguageTranslationInputSchema = z.object({
  textToTranslate: z.string().describe('The content to be translated.'),
  targetLanguage:
    z.string().describe('The target language for translation (e.g., "Telugu", "Hindi", "en").'),
});
export type DynamicMultiLanguageTranslationInput = z.infer<
  typeof DynamicMultiLanguageTranslationInputSchema
>;

const DynamicMultiLanguageTranslationOutputSchema = z.object({
  translatedText: z.string().describe('The translated text content.'),
});
export type DynamicMultiLanguageTranslationOutput = z.infer<
  typeof DynamicMultiLanguageTranslationOutputSchema
>;

const prompt = ai.definePrompt({
  name: 'dynamicMultiLanguageTranslationPrompt',
  input: {schema: DynamicMultiLanguageTranslationInputSchema},
  output: {schema: DynamicMultiLanguageTranslationOutputSchema},
  prompt: `Translate the following text into the specified target language.

Target Language: {{{targetLanguage}}}
Text to translate: """{{{textToTranslate}}}"""`,
});

const dynamicMultiLanguageTranslationFlow = ai.defineFlow(
  {
    name: 'dynamicMultiLanguageTranslationFlow',
    inputSchema: DynamicMultiLanguageTranslationInputSchema,
    outputSchema: DynamicMultiLanguageTranslationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  },
);

export async function translateContent(
  input: DynamicMultiLanguageTranslationInput,
): Promise<DynamicMultiLanguageTranslationOutput> {
  return dynamicMultiLanguageTranslationFlow(input);
}
