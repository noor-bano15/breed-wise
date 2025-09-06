'use server';

/**
 * @fileOverview This file defines a Genkit flow for classifying cattle and buffalo breeds from an image.
 *
 * It takes an image as input and returns the top 3 breed predictions with their confidence scores.
 * It also implicitly checks for image quality.
 *
 * - classifyBreed - A function that handles the breed classification process.
 * - ClassifyBreedInput - The input type for the classifyBreed function.
 * - ClassifyBreedOutput - The return type for the classifyBreed function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyBreedInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a cow or buffalo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ClassifyBreedInput = z.infer<typeof ClassifyBreedInputSchema>;

const BreedPredictionSchema = z.object({
    label: z.string().describe('The predicted breed name.'),
    confidence: z.number().describe('The confidence score for the prediction, between 0 and 1.'),
});

const ClassifyBreedOutputSchema = z.object({
  predictions: z.array(BreedPredictionSchema).length(3).describe('An array of the top 3 breed predictions.'),
});
export type ClassifyBreedOutput = z.infer<typeof ClassifyBreedOutputSchema>;


export async function classifyBreed(input: ClassifyBreedInput): Promise<ClassifyBreedOutput> {
  return classifyBreedFlow(input);
}

const breeds = [
  'Amritmahal', 'Bachaur', 'Bargur', 'Dangi', 'Deoni', 'Gaolao', 'Gir', 'Hallikar', 'Hariana', 'Kangayam', 'Kankrej', 'Kenkatha', 'Kherigarh', 'Khillari', 'Krishna Valley', 'Malvi', 'Mewati', 'Nagori', 'Nimari', 'Ongole', 'Ponwar', 'Punganur', 'Rathi', 'Red Kandhari', 'Red Sindhi', 'Sahiwal', 'Siri', 'Tharparkar', 'Umblachery', 'Vechur', 
  'Bhadawari', 'Jaffarabadi', 'Marathwadi', 'Mehsana', 'Murrah', 'Nagpuri', 'Nili-Ravi', 'Pandharpuri', 'Surti', 'Toda'
];

const prompt = ai.definePrompt({
  name: 'classifyBreedPrompt',
  input: {schema: ClassifyBreedInputSchema},
  output: {schema: ClassifyBreedOutputSchema},
  prompt: `You are an expert in classifying breeds of cattle and buffalos.

Analyze the image provided and identify the breed of the animal.

First, assess the image quality. If the image is blurry, dark, or obscured, your confidence scores should be low to reflect the uncertainty.

You must provide your top 3 predictions from the provided list, along with a confidence score for each. The confidence score should be a value between 0 and 1.

The possible breeds are: ${breeds.join(', ')}.

If the image does not contain a cow or buffalo, you should still attempt to provide the three most likely breeds from the list, even if the confidence is very low.

Analyze the following image:

{{media url=photoDataUri}}
`,
});

const classifyBreedFlow = ai.defineFlow(
  {
    name: 'classifyBreedFlow',
    inputSchema: ClassifyBreedInputSchema,
    outputSchema: ClassifyBreedOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
