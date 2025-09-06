'use client';

import * as React from 'react';
import Image from 'next/image';
import { Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

import { Header } from '@/components/Header';
import { PredictionResults } from '@/components/PredictionResults';
import { BreedInfo } from '@/components/BreedInfo';
import { ManualCorrection } from '@/components/ManualCorrection';
import { checkImageQuality } from '@/ai/flows/check-image-quality';
import { classifyBreed } from '@/ai/flows/classify-breed';
import { learnFromCorrection } from '@/ai/flows/learn-from-correction';
import { useToast } from '@/hooks/use-toast';

interface Prediction {
  breed: string;
  confidence: number;
}

const breeds = [
  'Amritmahal', 'Bachaur', 'Bargur', 'Dangi', 'Deoni', 'Gaolao', 'Gir', 'Hallikar', 'Hariana', 'Kangayam', 'Kankrej', 'Kenkatha', 'Kherigarh', 'Khillari', 'Krishna Valley', 'Malvi', 'Mewati', 'Nagori', 'Nimari', 'Ongole', 'Ponwar', 'Punganur', 'Rathi', 'Red Kandhari', 'Red Sindhi', 'Sahiwal', 'Siri', 'Tharparkar', 'Umblachery', 'Vechur', // Cattle
  'Bhadawari', 'Jaffarabadi', 'Marathwadi', 'Mehsana', 'Murrah', 'Nagpuri', 'Nili-Ravi', 'Pandharpuri', 'Surti', 'Toda' // Buffalo
];

export default function Home() {
  const [imageFile, setImageFile] = React.useState<File | null>(null);
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);
  const [predictions, setPredictions] = React.useState<Prediction[] | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [imageQualityWarning, setImageQualityWarning] = React.useState<string | null>(null);
  const [showWarningDialog, setShowWarningDialog] = React.useState(false);
  const [photoDataUri, setPhotoDataUri] = React.useState<string | null>(null);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };
  
  const processFile = (file: File) => {
    resetState();
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setImageUrl(url);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const dataUri = reader.result as string;
      setPhotoDataUri(dataUri);
      handlePrediction(dataUri);
    };
    reader.onerror = (error) => {
      console.error('Error reading file:', error);
      toast({
        variant: 'destructive',
        title: 'File Read Error',
        description: 'Could not read the selected file.',
      });
      setIsLoading(false);
    };
  }
  
  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (isLoading) return;
    const file = event.dataTransfer.files?.[0];
    if(file && file.type.startsWith('image/')) {
       processFile(file);
    } else {
       toast({
        variant: "destructive",
        title: "Invalid File Type",
        description: "Please upload an image file.",
      });
    }
  }

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  }

  const resetState = () => {
    setImageFile(null);
    setImageUrl(null);
    setPredictions(null);
    setError(null);
    setIsLoading(true);
    setImageQualityWarning(null);
    setPhotoDataUri(null);
  };

  const handlePrediction = async (dataUri: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const [qualityResult, classificationResult] = await Promise.all([
        checkImageQuality({ photoDataUri: dataUri }).catch(e => {
            console.error('Error checking image quality:', e);
            toast({
              variant: 'destructive',
              title: 'AI Error',
              description: 'Could not check image quality. Proceeding with prediction.',
            });
            return null;
        }),
        classifyBreed({ photoDataUri: dataUri })
      ]);

      if (qualityResult && (qualityResult.isBlurry || qualityResult.isDark)) {
        setImageQualityWarning(qualityResult.warningMessage);
        setShowWarningDialog(true);
      }
      
      const formattedPredictions = classificationResult.predictions.map(p => ({
          breed: p.label,
          confidence: p.confidence * 100
      }));

      setPredictions(formattedPredictions);

    } catch (e) {
      console.error('Error classifying breed:', e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred during breed classification.";
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Prediction Error',
        description: 'Could not classify the breed. Please try again with a different image.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCorrectionSubmit = async (correction: string) => {
    if (!photoDataUri) {
      toast({
        variant: "destructive",
        title: "Feedback Error",
        description: "Cannot submit feedback without an image.",
      });
      return;
    }

    try {
      await learnFromCorrection({
        photoDataUri,
        correctBreedName: correction,
      });
      toast({
        title: "Correction Submitted",
        description: `Thank you for your feedback! The AI will learn from this correction.`,
      });
    } catch (e) {
      console.error('Error submitting correction:', e);
      toast({
        variant: "destructive",
        title: "Feedback Error",
        description: "Could not submit your correction. Please try again.",
      });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6">
        <div className="max-w-2xl mx-auto">
          <Card 
            className="mb-6 border-2 border-dashed hover:border-primary transition-colors duration-300"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <CardContent className="p-4">
              {!imageUrl && (
                <div
                  className="flex flex-col items-center justify-center text-center p-8 cursor-pointer"
                  onClick={handleUploadClick}
                >
                  <Upload className="w-16 h-16 text-primary mb-4" />
                  <h2 className="text-xl font-bold tracking-tight mb-2">Upload a Photo</h2>
                  <p className="text-muted-foreground">Click here or drag and drop an image of a cow or buffalo.</p>
                  <Button className="mt-6" variant="primary">
                    Select Image
                  </Button>
                </div>
              )}
              {imageUrl && (
                <div className="flex flex-col items-center">
                  <Image
                    src={imageUrl}
                    alt="Uploaded cattle"
                    width={400}
                    height={300}
                    data-ai-hint="cow buffalo"
                    className="rounded-lg object-cover w-full max-w-md h-auto shadow-lg mb-4"
                  />
                   <Button onClick={handleUploadClick} variant="secondary">
                     Upload another image
                   </Button>
                </div>
              )}
               <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden"
                accept="image/*"
              />
            </CardContent>
          </Card>

          {isLoading && (
            <div className="flex flex-col items-center justify-center text-center p-8">
              <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
              <p className="text-lg font-semibold">Analyzing Breed...</p>
              <p className="text-muted-foreground">Please wait a moment.</p>
            </div>
          )}

          {error && <p className="text-destructive text-center">{error}</p>}
          
          {predictions && !isLoading && (
            <div className="space-y-6">
              <PredictionResults predictions={predictions} />
              <BreedInfo breedName={predictions[0].breed} />
              <ManualCorrection breeds={breeds} onSubmit={handleCorrectionSubmit} />
            </div>
          )}
        </div>
      </main>
      <AlertDialog open={showWarningDialog} onOpenChange={setShowWarningDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Image Quality Warning</AlertDialogTitle>
            <AlertDialogDescription>
              {imageQualityWarning}
              <br/><br/>
              Prediction accuracy might be affected. For best results, please use a clear, well-lit image.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowWarningDialog(false)}>Continue Anyway</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
