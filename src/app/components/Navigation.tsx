'use client';

import { useState } from 'react';

interface NavigationProps {
  activeTab: 'generator' | 'gallery';
  onTabChange: (tab: 'generator' | 'gallery') => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="bg-white shadow-lg rounded-xl p-4 mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="text-2xl">🎨</div>
          <h1 className="text-xl font-bold text-gray-800">
            Generador de Imágenes IA
          </h1>
        </div>
        
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => onTabChange('generator')}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeTab === 'generator'
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Generar
          </button>
          <button
            onClick={() => onTabChange('gallery')}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeTab === 'gallery'
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Galería
          </button>
        </div>
      </div>
    </nav>
  );
}
