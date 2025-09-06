'use client';

import React from 'react';
import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BreedDistributionChart } from '@/components/BreedDistributionChart';
import { useAuth } from '@/components/AuthContext';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
    const { isAdmin, loading } = useAuth();
    const router = useRouter();

    if (loading) {
        return <div>Loading...</div>; // Or a spinner
    }

    if (!isAdmin) {
        router.push('/');
        return null;
    }

    return (
        <AppLayout>
            <main className="flex-grow container mx-auto p-4 md:p-6">
                <div className="space-y-6">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                            <CardHeader>
                                <CardTitle>Total Scans</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold">1,234</p>
                                <p className="text-sm text-muted-foreground">+20.1% from last month</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Corrections Submitted</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold">56</p>
                                <p className="text-sm text-muted-foreground">Accuracy is improving</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <CardTitle>Active Field Workers</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-4xl font-bold">12</p>
                                <p className="text-sm text-muted-foreground">2 new this week</p>
                            </CardContent>
                        </Card>
                    </div>
                    <div>
                        <BreedDistributionChart />
                    </div>
                    {/* Placeholder for feedbacks table */}
                    <Card>
                       <CardHeader>
                          <CardTitle>Recent Feedback</CardTitle>
                       </CardHeader>
                       <CardContent>
                           <p className="text-muted-foreground">Feedback data will be displayed here.</p>
                       </CardContent>
                    </Card>
                </div>
            </main>
        </AppLayout>
    );
}
