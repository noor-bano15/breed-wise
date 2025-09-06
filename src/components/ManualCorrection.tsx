'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ManualCorrectionProps {
  breeds: string[];
  onSubmit: (correction: string) => void;
}

export const ManualCorrection: React.FC<ManualCorrectionProps> = ({ breeds, onSubmit }) => {
  const [selectedBreed, setSelectedBreed] = React.useState<string | undefined>(undefined);

  const handleSubmit = () => {
    if (selectedBreed) {
      onSubmit(selectedBreed);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Is the prediction incorrect?</CardTitle>
        <CardDescription>Help us improve by selecting the correct breed.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0">
          <Select onValueChange={setSelectedBreed} value={selectedBreed}>
            <SelectTrigger className="w-full sm:w-[280px]">
              <SelectValue placeholder="Select correct breed" />
            </SelectTrigger>
            <SelectContent>
              {breeds.sort().map((breed) => (
                <SelectItem key={breed} value={breed}>
                  {breed}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button 
            onClick={handleSubmit} 
            disabled={!selectedBreed} 
            className="w-full sm:w-auto"
            variant="secondary"
          >
            Submit Correction
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
