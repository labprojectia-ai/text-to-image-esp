'use client';

import { useState } from 'react';
import { GeneratedImage, GenerationProgress } from '../lib/types';
import { downloadImage, createFilename } from '../lib/utils';
import { useImageGeneration } from '../lib/hooks';
import PromptForm from './PromptForm';
import ImageModal from './ImageModal';

export default function ImageGenerator() {
  const {
    isGenerating,
    progress,
    generatedImage,
    error,
    generateImage,
    resetGeneration
  } = useImageGeneration();

  const [showModal, setShowModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (image: GeneratedImage) => {
    setIsDownloading(true);
    try {
      const filename = createFilename(image.prompt, image.imageDimensions);
      await downloadImage(image.url, filename);
    } catch (error) {
      console.error('Error downloading image:', error);
      alert('Error al descargar la imagen');
    } finally {
      setIsDownloading(false);
    }
  };

  const getProgressColor = (status: GenerationProgress['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-200';
      case 'processing':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-green-500';
      case 'error':
        return 'bg-red-500';
      default:
        return 'bg-gray-200';
    }
  };

  const getProgressIcon = (status: GenerationProgress['status']) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'processing':
        return '🎨';
      case 'completed':
        return '✅';
      case 'error':
        return '❌';
      default:
        return '⏳';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Formulario */}
      <PromptForm onGenerate={generateImage} isGenerating={isGenerating} />

      {/* Indicador de Progreso */}
      {isGenerating && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-2xl">{getProgressIcon(progress.status)}</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {progress.message}
              </h3>
              {progress.progress && (
                <p className="text-sm text-gray-600">
                  Progreso: {progress.progress}%
                </p>
              )}
            </div>
          </div>
          
          {progress.progress && (
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-500 ${getProgressColor(progress.status)}`}
                style={{ width: `${progress.progress}%` }}
              ></div>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="text-red-500 text-xl">❌</div>
            <div>
              <h3 className="text-lg font-semibold text-red-800">Error en la generación</h3>
              <p className="text-red-600 mt-1">{error}</p>
            </div>
          </div>
          <button
            onClick={resetGeneration}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Intentar de nuevo
          </button>
        </div>
      )}

      {/* Imagen Generada */}
      {generatedImage && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-800">
              ¡Imagen generada exitosamente!
            </h3>
            <button
              onClick={resetGeneration}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Imagen */}
            <div className="space-y-4">
              <div className="relative group">
                <img
                  src={generatedImage.url}
                  alt={generatedImage.prompt}
                  className="w-full rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setShowModal(true)}
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 rounded-lg flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-white bg-opacity-90 px-3 py-1 rounded-full text-sm font-medium">
                      Click para ampliar
                    </div>
                  </div>
                </div>
              </div>

              {/* Botones de acción */}
              <div className="flex space-x-3">
                <button
                  onClick={() => handleDownload(generatedImage)}
                  disabled={isDownloading}
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors flex items-center justify-center"
                >
                  {isDownloading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Descargando...
                    </>
                  ) : (
                    <>
                      📥 Descargar
                    </>
                  )}
                </button>
                <button
                  onClick={() => setShowModal(true)}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  ℹ️ Detalles
                </button>
              </div>
            </div>

            {/* Información */}
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Prompt:</h4>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                  {generatedImage.prompt}
                </p>
              </div>

              {generatedImage.negativePrompt && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Prompt Negativo:</h4>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {generatedImage.negativePrompt}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-800">Dimensiones:</span>
                  <p className="text-gray-600">{generatedImage.imageDimensions}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-800">Pasos:</span>
                  <p className="text-gray-600">{generatedImage.numInferenceSteps}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-800">Guía:</span>
                  <p className="text-gray-600">{generatedImage.guidanceScale}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-800">Algoritmo:</span>
                  <p className="text-gray-600">{generatedImage.scheduler}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de imagen */}
      {showModal && generatedImage && (
        <ImageModal
          image={generatedImage}
          onClose={() => setShowModal(false)}
          onDownload={() => handleDownload(generatedImage)}
          isDownloading={isDownloading}
        />
      )}
    </div>
  );
}
