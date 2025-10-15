'use client';

import { useState } from 'react';
import Navigation from './components/Navigation';
import ImageGenerator from './components/ImageGenerator';
import ImageGallery from './components/ImageGallery';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'generator' | 'gallery'>('generator');

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        
        {activeTab === 'generator' ? (
          <ImageGenerator />
        ) : (
          <ImageGallery />
        )}
      </div>
    </main>
  );
}
