import React from 'react';
import { CowIcon } from './icons/CowIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-card border-b sticky top-0 z-10 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <div className="flex items-center space-x-3">
            <CowIcon className="h-8 w-8 text-primary" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              BreedWise
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
