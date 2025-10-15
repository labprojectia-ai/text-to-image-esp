import { GeneratedImage, GalleryImage, PaginationInfo } from './types';

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const downloadImage = async (url: string, filename: string): Promise<void> => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    console.error('Error downloading image:', error);
    throw new Error('Error al descargar la imagen');
  }
};

export const createThumbnail = (url: string, size: number = 200): string => {
  // Para simplificar, usamos la URL original como thumbnail
  // En una implementación real, podrías usar un servicio de thumbnails
  return url;
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const paginateArray = <T>(
  array: T[],
  currentPage: number,
  itemsPerPage: number
): { items: T[]; pagination: PaginationInfo } => {
  const totalItems = array.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const items = array.slice(startIndex, endIndex);
  
  return {
    items,
    pagination: {
      currentPage,
      totalPages,
      totalItems,
      itemsPerPage
    }
  };
};

export const validatePrompt = (prompt: string): { isValid: boolean; error?: string } => {
  if (!prompt || prompt.trim().length === 0) {
    return { isValid: false, error: 'El prompt no puede estar vacío' };
  }
  
  if (prompt.length < 3) {
    return { isValid: false, error: 'El prompt debe tener al menos 3 caracteres' };
  }
  
  if (prompt.length > 1000) {
    return { isValid: false, error: 'El prompt no puede exceder 1000 caracteres' };
  }
  
  return { isValid: true };
};

export const getImageDimensions = (dimensions: string): { width: number; height: number } => {
  const [width, height] = dimensions.split('x').map(Number);
  return { width, height };
};

export const createFilename = (prompt: string, dimensions: string): string => {
  const sanitizedPrompt = prompt
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 50);
  
  const timestamp = new Date().toISOString().split('T')[0];
  return `ai-image-${sanitizedPrompt}-${dimensions}-${timestamp}.png`;
};
