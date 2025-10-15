'use client';

import { useState, useCallback } from 'react';
import { ImageGenerationRequest, GeneratedImage, GenerationProgress } from './types';
import { saveGeneratedImage, saveToGallery } from './storage';
import { generateId, createFilename } from './utils';

export const useImageGeneration = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState<GenerationProgress>({
    status: 'pending',
    message: 'Listo para generar'
  });
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateImage = useCallback(async (request: ImageGenerationRequest) => {
    setIsGenerating(true);
    setError(null);
    setProgress({
      status: 'processing',
      message: 'Enviando solicitud a la IA...',
      progress: 10
    });

    try {
      setProgress({
        status: 'processing',
        message: 'Procesando imagen...',
        progress: 30
      });

      const response = await fetch('/api/replicate/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Error en la generación de imagen');
      }

      setProgress({
        status: 'processing',
        message: 'Finalizando generación...',
        progress: 80
      });

      const data = await response.json();
      
      if (!data.output || data.output.length === 0) {
        throw new Error('No se generó ninguna imagen');
      }

      const imageUrl = data.output[0];
      const imageId = generateId();
      
      const newImage: GeneratedImage = {
        id: imageId,
        url: imageUrl,
        prompt: request.prompt,
        negativePrompt: request.negativePrompt,
        imageDimensions: request.imageDimensions,
        numInferenceSteps: request.numInferenceSteps,
        guidanceScale: request.guidanceScale,
        scheduler: request.scheduler,
        modelVersion: 'stable-diffusion-db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf',
        createdAt: new Date(),
        downloadUrl: imageUrl
      };

      // Guardar en el historial
      saveGeneratedImage(newImage);
      
      // Guardar en la galería
      saveToGallery({
        id: imageId,
        url: imageUrl,
        prompt: request.prompt,
        createdAt: new Date(),
        thumbnailUrl: imageUrl
      });

      setGeneratedImage(newImage);
      setProgress({
        status: 'completed',
        message: '¡Imagen generada exitosamente!',
        progress: 100
      });

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      setProgress({
        status: 'error',
        message: `Error: ${errorMessage}`
      });
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const resetGeneration = useCallback(() => {
    setGeneratedImage(null);
    setError(null);
    setProgress({
      status: 'pending',
      message: 'Listo para generar'
    });
  }, []);

  return {
    isGenerating,
    progress,
    generatedImage,
    error,
    generateImage,
    resetGeneration
  };
};
