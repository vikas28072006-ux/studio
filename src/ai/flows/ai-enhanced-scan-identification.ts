'use server';
/**
 * @fileOverview This file implements a Genkit flow for identifying medicine names from scanned images.
 * It uses a multimodal LLM to perform OCR on images of pill sheets or syrup labels and extracts the medicine name.
 *
 * - scanIdentifyMedicine - A function that handles the medicine identification process from an image.
 * - ScanIdentificationInput - The input type for the scanIdentifyMedicine function.
 * - ScanIdentificationOutput - The return type for the scanIdentifyMedicine function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the medicine identification.
const ScanIdentificationInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a pill sheet or syrup label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ScanIdentificationInput = z.infer<typeof ScanIdentificationInputSchema>;

// Define the output schema for the medicine identification.
const ScanIdentificationOutputSchema = z.object({
  medicineName: z.string().describe('The identified name of the medicine from the scanned image. Returns "UNKNOWN" if no name can be confidently identified.'),
});
export type ScanIdentificationOutput = z.infer<typeof ScanIdentificationOutputSchema>;

/**
 * Identifies the medicine name from a provided image of a pill sheet or syrup label.
 * @param input - An object containing the image data as a data URI.
 * @returns A promise that resolves to an object containing the identified medicine name.
 */
export async function scanIdentifyMedicine(input: ScanIdentificationInput): Promise<ScanIdentificationOutput> {
  return scanIdentificationFlow(input);
}

// Define the prompt for the medicine identification.
const identifyMedicinePrompt = ai.definePrompt({
  name: 'identifyMedicinePrompt',
  input: {schema: ScanIdentificationInputSchema},
  output: {schema: ScanIdentificationOutputSchema},
  prompt: `You are an expert OCR and medicine identification system.\nYour primary task is to accurately extract the *official name* of the medicine from the provided image of a pill sheet, medicine strip, or syrup label.\n\nCarefully examine the image to identify any prominent medicine names. Even if the text is partially obscured, blurry, or in challenging conditions, do your best to discern the correct name.\nPrioritize the most prominent, clear, or frequently appearing medicine name if multiple labels are present.\n\nIf you are absolutely unable to confidently identify any medicine name, return "UNKNOWN" for the medicineName field in your response.\n\nImage: {{media url=imageDataUri}}\n\nPlease respond with a JSON object containing only the identified medicine name.\nExample:\n{\n  "medicineName": "Paracetamol"\n}\n`,
});

// Define the Genkit flow for medicine identification.
const scanIdentificationFlow = ai.defineFlow(
  {
    name: 'scanIdentificationFlow',
    inputSchema: ScanIdentificationInputSchema,
    outputSchema: ScanIdentificationOutputSchema,
  },
  async (input) => {
    // Generate the medicine name using the multimodal model and the defined prompt.
    const { output } = await ai.generate({
      prompt: identifyMedicinePrompt,
      input: input, // Pass the flow's input directly to the prompt
      model: 'googleai/gemini-2.5-flash-image', // Using a multimodal model suitable for image understanding
      config: {
        responseModalities: ['TEXT'], // We expect the output to be text (JSON)
      },
    });

    if (!output) {
      throw new Error('Failed to identify medicine name from image or output format was incorrect.');
    }

    return output;
  }
);
