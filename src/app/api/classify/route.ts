import { NextRequest, NextResponse } from 'next/server';
import { generateBreedDescription } from '@/ai/flows/generate-breed-description';

const breeds = [
  'Amritmahal', 'Bachaur', 'Bargur', 'Dangi', 'Deoni', 'Gaolao', 'Gir', 'Hallikar', 'Hariana', 'Kangayam', 'Kankrej', 'Kenkatha', 'Kherigarh', 'Khillari', 'Krishna Valley', 'Malvi', 'Mewati', 'Nagori', 'Nimari', 'Ongole', 'Ponwar', 'Punganur', 'Rathi', 'Red Kandhari', 'Red Sindhi', 'Sahiwal', 'Siri', 'Tharparkar', 'Umblachery', 'Vechur', // Cattle
  'Bhadawari', 'Jaffarabadi', 'Marathwadi', 'Mehsana', 'Murrah', 'Nagpuri', 'Nili-Ravi', 'Pandharpuri', 'Surti', 'Toda' // Buffalo
];

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    
    if (!file.type.startsWith('image/')) {
        return NextResponse.json({ error: 'Invalid file type. Please upload an image.' }, { status: 400 });
    }

    // In a real application, you would send the image to a model endpoint.
    // For this prototype, we'll simulate the prediction.
    console.log(`Received file: ${file.name}, size: ${file.size}, type: ${file.type}`);

    // Simulate model inference delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const shuffledBreeds = [...breeds].sort(() => 0.5 - Math.random());
    const mockPredictions = [
      { breed: shuffledBreeds[0], confidence: Math.floor(Math.random() * (95 - 75 + 1)) + 75 },
      { breed: shuffledBreeds[1], confidence: Math.floor(Math.random() * (15 - 5 + 1)) + 5 },
      { breed: shuffledBreeds[2], confidence: Math.floor(Math.random() * (10 - 1 + 1)) + 1 },
    ];
    
    const topBreed = mockPredictions[0].breed;
    
    // Generate description for the top breed
    const descriptionResult = await generateBreedDescription({ breedName: topBreed });
    
    const responsePayload = {
        predictions: mockPredictions,
        description: {
            breed: topBreed,
            text: descriptionResult.description,
        }
    };

    return NextResponse.json(responsePayload);

  } catch (error) {
    console.error('API Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: 'Internal Server Error', details: errorMessage }, { status: 500 });
  }
}
