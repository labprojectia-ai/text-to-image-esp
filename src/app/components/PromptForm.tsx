'use client';

import { useState } from 'react';
import { ImageGenerationRequest } from '../lib/types';
import { validatePrompt } from '../lib/utils';

interface PromptFormProps {
  onGenerate: (request: ImageGenerationRequest) => void;
  isGenerating: boolean;
}

export default function PromptForm({ onGenerate, isGenerating }: PromptFormProps) {
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [imageDimensions, setImageDimensions] = useState<'512x512' | '768x768' | '1024x1024'>('512x512');
  const [numInferenceSteps, setNumInferenceSteps] = useState(50);
  const [guidanceScale, setGuidanceScale] = useState(7.5);
  const [scheduler, setScheduler] = useState<'DPMSolverMultistep' | 'K_EULER' | 'K_EULER_ANCESTRAL' | 'PNDM'>('DPMSolverMultistep');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validatePrompt(prompt);
    if (!validation.isValid) {
      setValidationError(validation.error || 'Error de validación');
      return;
    }

    setValidationError(null);
    
    const request: ImageGenerationRequest = {
      prompt: prompt.trim(),
      negativePrompt: negativePrompt.trim() || undefined,
      imageDimensions,
      numOutputs: 1,
      numInferenceSteps,
      guidanceScale,
      scheduler
    };

    onGenerate(request);
  };

  const examplePrompts = [
    "Un gato espacial con aurora boreal de fondo, arte digital",
    "Paisaje futurista de una ciudad flotante al atardecer",
    "Retrato de un dragón amigable en un jardín mágico",
    "Arquitectura gótica en un bosque encantado",
    "Robot vintage en una cafetería de los años 50"
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Generador de Imágenes IA
        </h2>
        <p className="text-gray-600">
          Describe la imagen que quieres crear y la IA la generará para ti
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Prompt Principal */}
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
            Descripción de la imagen *
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe detalladamente la imagen que quieres generar..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            rows={4}
            disabled={isGenerating}
            required
          />
          {validationError && (
            <p className="text-red-500 text-sm mt-1">{validationError}</p>
          )}
        </div>

        {/* Prompt Negativo */}
        <div>
          <label htmlFor="negativePrompt" className="block text-sm font-medium text-gray-700 mb-2">
            Prompt Negativo (opcional)
          </label>
          <input
            type="text"
            id="negativePrompt"
            value={negativePrompt}
            onChange={(e) => setNegativePrompt(e.target.value)}
            placeholder="Describe lo que NO quieres en la imagen..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            disabled={isGenerating}
          />
        </div>

        {/* Dimensiones */}
        <div>
          <label htmlFor="dimensions" className="block text-sm font-medium text-gray-700 mb-2">
            Dimensiones de la imagen
          </label>
          <select
            id="dimensions"
            value={imageDimensions}
            onChange={(e) => setImageDimensions(e.target.value as any)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            disabled={isGenerating}
          >
            <option value="512x512">512x512 (Rápido)</option>
            <option value="768x768">768x768 (Balanceado)</option>
            <option value="1024x1024">1024x1024 (Alta calidad)</option>
          </select>
        </div>

        {/* Botón de opciones avanzadas */}
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-purple-600 hover:text-purple-700 font-medium text-sm"
          disabled={isGenerating}
        >
          {showAdvanced ? 'Ocultar' : 'Mostrar'} opciones avanzadas
        </button>

        {/* Opciones Avanzadas */}
        {showAdvanced && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <label htmlFor="steps" className="block text-sm font-medium text-gray-700 mb-2">
                Pasos de inferencia: {numInferenceSteps}
              </label>
              <input
                type="range"
                id="steps"
                min="20"
                max="100"
                value={numInferenceSteps}
                onChange={(e) => setNumInferenceSteps(Number(e.target.value))}
                className="w-full"
                disabled={isGenerating}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>20 (Rápido)</span>
                <span>100 (Detallado)</span>
              </div>
            </div>

            <div>
              <label htmlFor="guidance" className="block text-sm font-medium text-gray-700 mb-2">
                Escala de guía: {guidanceScale}
              </label>
              <input
                type="range"
                id="guidance"
                min="1"
                max="20"
                step="0.5"
                value={guidanceScale}
                onChange={(e) => setGuidanceScale(Number(e.target.value))}
                className="w-full"
                disabled={isGenerating}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1 (Creativo)</span>
                <span>20 (Preciso)</span>
              </div>
            </div>

            <div>
              <label htmlFor="scheduler" className="block text-sm font-medium text-gray-700 mb-2">
                Algoritmo de muestreo
              </label>
              <select
                id="scheduler"
                value={scheduler}
                onChange={(e) => setScheduler(e.target.value as any)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                disabled={isGenerating}
              >
                <option value="DPMSolverMultistep">DPMSolverMultistep (Recomendado)</option>
                <option value="K_EULER">K_EULER</option>
                <option value="K_EULER_ANCESTRAL">K_EULER_ANCESTRAL</option>
                <option value="PNDM">PNDM</option>
              </select>
            </div>
          </div>
        )}

        {/* Ejemplos de prompts */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Ejemplos de prompts:</p>
          <div className="flex flex-wrap gap-2">
            {examplePrompts.map((example, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setPrompt(example)}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                disabled={isGenerating}
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        {/* Botón de generar */}
        <button
          type="submit"
          disabled={isGenerating || !prompt.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          {isGenerating ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Generando...
            </div>
          ) : (
            'Generar Imagen'
          )}
        </button>
      </form>
    </div>
  );
}
