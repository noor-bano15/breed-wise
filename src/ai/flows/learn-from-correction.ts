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

const learnFromCorrectionFlow = ai.defineFlow(
  {
    name: 'learnFromCorrectionFlow',
    inputSchema: LearnFromCorrectionInputSchema,
    outputSchema: LearnFromCorrectionOutputSchema,
  },
  async (input) => {
    // In a real application, you would store this correction in a database like Firestore
    // to fine-tune your model or for manual review.
    // For this prototype, we'll just log it and return a confirmation.
    console.log(
      `Received correction: ${input.correctBreedName} for image.`
    );
    
    // The AI could be prompted to acknowledge the correction, but for now,
    // a simple confirmation is sufficient and more efficient.
    return {
      confirmationMessage: `Thank you for your feedback! We've noted that the correct breed is ${input.correctBreedName}.`,
    };
  }
);
