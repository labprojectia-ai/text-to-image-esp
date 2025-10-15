import { GeneratedImage, GalleryImage } from './types';

const STORAGE_KEY = 'ai-image-generator-history';
const GALLERY_KEY = 'ai-image-generator-gallery';

export const saveGeneratedImage = (image: GeneratedImage): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const existingImages = getGeneratedImages();
    const updatedImages = [image, ...existingImages];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedImages));
  } catch (error) {
    console.error('Error saving image to localStorage:', error);
  }
};

export const getGeneratedImages = (): GeneratedImage[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const images = JSON.parse(stored);
    return images.map((img: any) => ({
      ...img,
      createdAt: new Date(img.createdAt)
    }));
  } catch (error) {
    console.error('Error loading images from localStorage:', error);
    return [];
  }
};

export const saveToGallery = (image: GalleryImage): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const existingGallery = getGalleryImages();
    const updatedGallery = [image, ...existingGallery];
    localStorage.setItem(GALLERY_KEY, JSON.stringify(updatedGallery));
  } catch (error) {
    console.error('Error saving to gallery:', error);
  }
};

export const getGalleryImages = (): GalleryImage[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(GALLERY_KEY);
    if (!stored) return [];
    
    const images = JSON.parse(stored);
    return images.map((img: any) => ({
      ...img,
      createdAt: new Date(img.createdAt)
    }));
  } catch (error) {
    console.error('Error loading gallery from localStorage:', error);
    return [];
  }
};

export const deleteImageFromGallery = (imageId: string): void => {
  if (typeof window === 'undefined') return;
  
  try {
    const existingGallery = getGalleryImages();
    const updatedGallery = existingGallery.filter(img => img.id !== imageId);
    localStorage.setItem(GALLERY_KEY, JSON.stringify(updatedGallery));
  } catch (error) {
    console.error('Error deleting image from gallery:', error);
  }
};

export const clearAllData = (): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(GALLERY_KEY);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
