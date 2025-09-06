'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a concise description of a cattle or buffalo breed.
 *
 * The flow takes the breed name as input and returns a description that includes the breed's origin, key traits, and milk yield.
 *
 * @fileOverview A plant problem diagnosis AI agent.
 * - generateBreedDescription - A function that handles the breed description generation process.
 * - GenerateBreedDescriptionInput - The input type for the generateBreedDescription function.
 * - GenerateBreedDescriptionOutput - The return type for the generateBreedDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBreedDescriptionInputSchema = z.object({
  breedName: z.string().describe('The name of the cattle or buffalo breed.'),
});
export type GenerateBreedDescriptionInput = z.infer<typeof GenerateBreedDescriptionInputSchema>;

const GenerateBreedDescriptionOutputSchema = z.object({
  description: z.string().describe('A concise description of the breed, including its origin, key traits, and milk yield.'),
});
export type GenerateBreedDescriptionOutput = z.infer<typeof GenerateBreedDescriptionOutputSchema>;

export async function generateBreedDescription(input: GenerateBreedDescriptionInput): Promise<GenerateBreedDescriptionOutput> {
  return generateBreedDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBreedDescriptionPrompt',
  input: {schema: GenerateBreedDescriptionInputSchema},
  output: {schema: GenerateBreedDescriptionOutputSchema},
  prompt: `You are an expert in cattle and buffalo breeds. Provide a concise description of the following breed, including its origin, key traits, and milk yield.\n\nBreed Name: {{{breedName}}}`,
});

const generateBreedDescriptionFlow = ai.defineFlow(
  {
    name: 'generateBreedDescriptionFlow',
    inputSchema: GenerateBreedDescriptionInputSchema,
    outputSchema: GenerateBreedDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
