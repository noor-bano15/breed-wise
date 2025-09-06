'use server';

/**
 * @fileOverview This file defines a Genkit flow for getting breed statistics.
 *
 * In a real application, this would query a database like Firestore.
 * For this prototype, it returns mock data.
 * 
 * - getBreedStats - A function that returns breed statistics.
 * - BreedStatsOutput - The return type for the getBreedStats function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const BreedCountSchema = z.object({
  breed: z.string(),
  count: z.number(),
});

const BreedStatsOutputSchema = z.object({
  breedCounts: z.array(BreedCountSchema),
});
export type BreedStatsOutput = z.infer<typeof BreedStatsOutputSchema>;

export async function getBreedStats(): Promise<BreedStatsOutput> {
  return getBreedStatsFlow();
}

const getBreedStatsFlow = ai.defineFlow(
  {
    name: 'getBreedStatsFlow',
    inputSchema: z.undefined(),
    outputSchema: BreedStatsOutputSchema,
  },
  async () => {
    // In a real application, you would fetch this data from Firestore.
    // For this prototype, we'll return some mock data.
    const mockData = [
      { breed: 'Gir', count: 150 },
      { breed: 'Sahiwal', count: 120 },
      { breed: 'Red Sindhi', count: 90 },
      { breed: 'Murrah', count: 200 },
      { breed: 'Jaffarabadi', count: 80 },
      { breed: 'Hallikar', count: 60 },
      { breed: 'Kankrej', count: 110 },
    ];
    
    // Simulate some network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return {
      breedCounts: mockData.sort((a, b) => b.count - a.count),
    };
  }
);
