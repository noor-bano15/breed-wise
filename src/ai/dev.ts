import { config } from 'dotenv';
config();

import '@/ai/flows/translate-breed-description.ts';
import '@/ai/flows/generate-breed-description.ts';
import '@/ai/flows/check-image-quality.ts';
import '@/ai/flows/classify-breed.ts';
import '@/ai/flows/learn-from-correction.ts';
