'use server';
/**
 * @fileOverview This file provides a Genkit flow for dynamic multi-language translation.
 * It is optimized to handle both plain text and structured text with custom delimiters.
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
  prompt: `You are a professional medical translator. Translate the following text into the specified target language accurately.

CRITICAL INSTRUCTIONS:
1. If the input contains custom delimiters like "NAME_START", "NAME_END", "CAUSE_START", etc., you MUST preserve these delimiters EXACTLY in your output and only translate the text between them.
2. Maintain a professional and helpful tone.
3. Ensure medical terms are translated into their most commonly understood counterparts in the target language.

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
