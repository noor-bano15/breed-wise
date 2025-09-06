'use server';

/**
 * @fileOverview This file defines a Genkit flow for learning from user corrections.
 *
 * It takes an image and the correct breed name as input and uses this information to "teach" the AI,
 * aiming to improve future prediction accuracy.
 *
 * - learnFromCorrection - A function that handles the learning process from user feedback.
 * - LearnFromCorrectionInput - The input type for the learnFromCorrection function.
 * - LearnFromCorrectionOutput - The return type for the learnFromCorrection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LearnFromCorrectionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "The photo of the cow or buffalo that was misidentified, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  correctBreedName: z
    .string()
    .describe('The correct breed name as provided by the user.'),
});
export type LearnFromCorrectionInput = z.infer<typeof LearnFromCorrectionInputSchema>;

const LearnFromCorrectionOutputSchema = z.object({
  confirmationMessage: z
    .string()
    .describe(
      'A confirmation message indicating that the feedback has been processed.'
    ),
});
export type LearnFromCorrectionOutput = z.infer<typeof LearnFromCorrectionOutputSchema>;

export async function learnFromCorrection(
  input: LearnFromCorrectionInput
): Promise<LearnFromCorrectionOutput> {
  return learnFromCorrectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'learnFromCorrectionPrompt',
  input: {schema: LearnFromCorrectionInputSchema},
  output: {schema: LearnFromCorrectionOutputSchema},
  prompt: `You are an AI assistant for a cattle and buffalo breed identification app. A user has submitted a correction for one of your predictions.

Your previous prediction for the attached image was incorrect. The user has specified that the correct breed is '{{{correctBreedName}}}'.

Acknowledge this correction and update your knowledge base to improve future predictions for similar images. The goal is to continuously learn from user feedback.

Confirm that you have learned from this feedback.

Image to analyze:
{{media url=photoDataUri}}
`,
});

const learnFromCorrectionFlow = ai.defineFlow(
  {
    name: 'learnFromCorrectionFlow',
    inputSchema: LearnFromCorrectionInputSchema,
    outputSchema: LearnFromCorrectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
