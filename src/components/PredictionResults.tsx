'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface Prediction {
  breed: string;
  confidence: number;
}

interface PredictionResultsProps {
  predictions: Prediction[];
}

export const PredictionResults: React.FC<PredictionResultsProps> = ({ predictions }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top 3 Predictions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {predictions.map((p, index) => (
          <div key={p.breed}>
            <div className="flex justify-between items-baseline mb-1">
              <span className={`font-semibold ${index === 0 ? 'text-primary' : 'text-foreground'}`}>
                {index + 1}. {p.breed}
              </span>
              <span className={`text-sm font-medium ${index === 0 ? 'text-primary' : 'text-muted-foreground'}`}>
                {p.confidence.toFixed(1)}% confidence
              </span>
            </div>
            <Progress value={p.confidence} className="h-2" aria-label={`${p.breed} confidence`} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
