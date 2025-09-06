'use server';

/**
 * @fileOverview This file defines a Genkit flow to check the quality of an uploaded image.
 *
 * It uses a prompt to determine if the image is blurry or dark and returns a warning message if the image quality is poor.
 * - checkImageQuality - A function that handles the image quality check process.
 * - CheckImageQualityInput - The input type for the checkImageQuality function.
 * - CheckImageQualityOutput - The return type for the checkImageQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CheckImageQualityInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of a cow or buffalo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type CheckImageQualityInput = z.infer<typeof CheckImageQualityInputSchema>;

const CheckImageQualityOutputSchema = z.object({
  isBlurry: z.boolean().describe('Whether the image is blurry.'),
  isDark: z.boolean().describe('Whether the image is dark.'),
  warningMessage: z
    .string()
    .describe('A warning message if the image is blurry or dark.'),
});
export type CheckImageQualityOutput = z.infer<typeof CheckImageQualityOutputSchema>;

export async function checkImageQuality(input: CheckImageQualityInput): Promise<CheckImageQualityOutput> {
  return checkImageQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'checkImageQualityPrompt',
  input: {schema: CheckImageQualityInputSchema},
  output: {schema: CheckImageQualityOutputSchema},
  prompt: `You are an AI assistant that checks the quality of an image of a cow or buffalo.

You will analyze the image and determine if it is blurry or dark.

Based on your analysis, you will set the isBlurry and isDark output fields appropriately.

If the image is blurry or dark, you will also generate a warning message that informs the user that the image quality is poor and that they should upload a better image for accurate breed prediction.

Analyze the following image:

{{media url=photoDataUri}}
`,
});

const checkImageQualityFlow = ai.defineFlow(
  {
    name: 'checkImageQualityFlow',
    inputSchema: CheckImageQualityInputSchema,
    outputSchema: CheckImageQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
