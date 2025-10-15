export interface ImageGenerationRequest {
  prompt: string;
  negativePrompt?: string;
  imageDimensions: '512x512' | '768x768' | '1024x1024';
  numOutputs: number;
  numInferenceSteps: number;
  guidanceScale: number;
  scheduler: 'DPMSolverMultistep' | 'K_EULER' | 'K_EULER_ANCESTRAL' | 'PNDM';
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  negativePrompt?: string;
  imageDimensions: string;
  numInferenceSteps: number;
  guidanceScale: number;
  scheduler: string;
  modelVersion: string;
  createdAt: Date;
  downloadUrl?: string;
}

export interface ImageGenerationResponse {
  output: string[];
  error?: string;
}

export interface GenerationProgress {
  status: 'pending' | 'processing' | 'completed' | 'error';
  message: string;
  progress?: number;
}

export interface GalleryImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: Date;
  thumbnailUrl?: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}
