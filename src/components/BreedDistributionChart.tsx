'use client';

import * as React from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTheme } from 'next-themes';
import { getBreedStats } from '@/ai/flows/get-breed-stats';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';

interface BreedStat {
  breed: string;
  count: number;
}

export function BreedDistributionChart() {
  const { resolvedTheme } = useTheme();
  const [data, setData] = React.useState<BreedStat[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();


  React.useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const stats = await getBreedStats();
        setData(stats.breedCounts);
      } catch (error) {
        console.error("Error fetching breed stats:", error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not load breed distribution data.'
        })
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [toast]);

  const foregroundColor = resolvedTheme === 'dark' ? '#f9fafb' : '#030712';
  const gridColor = resolvedTheme === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)';

  return (
    <Card>
      <CardHeader>
        <CardTitle>Breed Distribution</CardTitle>
        <CardDescription>A summary of all breeds scanned.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
            <Skeleton className="w-full h-[350px]" />
        ) : (
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="breed" tick={{ fill: foregroundColor }} tickLine={{ stroke: foregroundColor }} />
              <YAxis tick={{ fill: foregroundColor }} tickLine={{ stroke: foregroundColor }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: resolvedTheme === 'dark' ? '#030712' : '#ffffff',
                  borderColor: resolvedTheme === 'dark' ? '#1f2937' : '#e5e7eb',
                }}
              />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        )}
      </CardContent>
    </Card>
  );
}
