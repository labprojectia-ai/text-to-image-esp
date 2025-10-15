'use client';

import { useState, useEffect } from 'react';
import { GalleryImage } from '../lib/types';
import { getGalleryImages, deleteImageFromGallery } from '../lib/storage';
import { paginateArray, formatDate } from '../lib/utils';
import ImageModal from './ImageModal';

export default function ImageGallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isDownloading, setDownloading] = useState(false);
  const itemsPerPage = 12;

  useEffect(() => {
    const galleryImages = getGalleryImages();
    setImages(galleryImages);
  }, []);

  const { items: paginatedImages, pagination } = paginateArray(
    images,
    currentPage,
    itemsPerPage
  );

  const handleDeleteImage = (imageId: string) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta imagen de la galería?')) {
      deleteImageFromGallery(imageId);
      setImages(prev => prev.filter(img => img.id !== imageId));
    }
  };

  const handleDownload = async (image: GalleryImage) => {
    setDownloading(true);
    try {
      const response = await fetch(image.url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `ai-image-${image.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error('Error downloading image:', error);
      alert('Error al descargar la imagen');
    } finally {
      setDownloading(false);
    }
  };

  const handleImageClick = (image: GalleryImage) => {
    setSelectedImage(image);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImage(null);
  };

  if (images.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">🖼️</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Galería Vacía
        </h3>
        <p className="text-gray-600">
          Genera tu primera imagen para verla aquí
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Galería de Imágenes
            </h2>
            <p className="text-gray-600 mt-1">
              {pagination.totalItems} imagen{pagination.totalItems !== 1 ? 'es' : ''} generada{pagination.totalItems !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="text-sm text-gray-500">
            Página {pagination.currentPage} de {pagination.totalPages}
          </div>
        </div>
      </div>

      {/* Grid de Imágenes */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {paginatedImages.map((image) => (
          <div
            key={image.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
          >
            <div className="relative aspect-square">
              <img
                src={image.thumbnailUrl || image.url}
                alt={image.prompt}
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => handleImageClick(image)}
              />
              
              {/* Overlay con acciones */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleImageClick(image);
                    }}
                    className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-colors"
                    title="Ver detalles"
                  >
                    👁️
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(image);
                    }}
                    className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-colors"
                    title="Descargar"
                  >
                    📥
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteImage(image.id);
                    }}
                    className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-colors"
                    title="Eliminar"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-3">
              <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                {image.prompt}
              </p>
              <p className="text-xs text-gray-400">
                {formatDate(image.createdAt)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Paginación */}
      {pagination.totalPages > 1 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              ← Anterior
            </button>
            
            <div className="flex space-x-1">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    page === currentPage
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, pagination.totalPages))}
              disabled={currentPage === pagination.totalPages}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Siguiente →
            </button>
          </div>
        </div>
      )}

      {/* Modal de imagen */}
      {showModal && selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Imagen de la Galería
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedImage.url}
                    alt={selectedImage.prompt}
                    className="w-full rounded-lg shadow-lg"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Prompt:</h3>
                    <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {selectedImage.prompt}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Fecha de Creación:</h3>
                    <p className="text-gray-600">
                      {formatDate(selectedImage.createdAt)}
                    </p>
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      onClick={() => handleDownload(selectedImage)}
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
                      onClick={() => {
                        handleDeleteImage(selectedImage.id);
                        handleCloseModal();
                      }}
                      className="flex-1 bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
