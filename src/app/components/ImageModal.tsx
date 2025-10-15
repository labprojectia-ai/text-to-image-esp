'use client';

import { GeneratedImage } from '../lib/types';
import { formatDate } from '../lib/utils';

interface ImageModalProps {
  image: GeneratedImage;
  onClose: () => void;
  onDownload: () => void;
  isDownloading: boolean;
}

export default function ImageModal({ image, onClose, onDownload, isDownloading }: ImageModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Detalles de la Imagen
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ✕
            </button>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Imagen */}
            <div>
              <img
                src={image.url}
                alt={image.prompt}
                className="w-full rounded-lg shadow-lg"
              />
            </div>

            {/* Información */}
            <div className="space-y-6">
              {/* Prompt */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Prompt:</h3>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                  {image.prompt}
                </p>
              </div>

              {/* Prompt Negativo */}
              {image.negativePrompt && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Prompt Negativo:</h3>
                  <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {image.negativePrompt}
                  </p>
                </div>
              )}

              {/* Configuración Técnica */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Configuración Técnica:</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <span className="font-medium text-gray-800 block">Dimensiones:</span>
                    <span className="text-gray-600">{image.imageDimensions}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <span className="font-medium text-gray-800 block">Pasos de Inferencia:</span>
                    <span className="text-gray-600">{image.numInferenceSteps}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <span className="font-medium text-gray-800 block">Escala de Guía:</span>
                    <span className="text-gray-600">{image.guidanceScale}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <span className="font-medium text-gray-800 block">Algoritmo:</span>
                    <span className="text-gray-600">{image.scheduler}</span>
                  </div>
                </div>
              </div>

              {/* Metadatos */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Metadatos:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-800">ID:</span>
                    <span className="text-gray-600 font-mono text-xs">{image.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-800">Fecha de Creación:</span>
                    <span className="text-gray-600">{formatDate(image.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-800">Modelo:</span>
                    <span className="text-gray-600 text-xs">Stable Diffusion</span>
                  </div>
                </div>
              </div>

              {/* Botones de Acción */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={onDownload}
                  disabled={isDownloading}
                  className="flex-1 bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors flex items-center justify-center"
                >
                  {isDownloading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Descargando...
                    </>
                  ) : (
                    <>
                      📥 Descargar Imagen
                    </>
                  )}
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-600 text-white py-3 px-4 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
