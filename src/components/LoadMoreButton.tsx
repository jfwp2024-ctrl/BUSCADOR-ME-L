import React from 'react';
import { Plus, Loader2 } from 'lucide-react';

interface LoadMoreButtonProps {
  onLoadMore: () => void;
  isLoading: boolean;
  totalCount: number;
}

export function LoadMoreButton({ onLoadMore, isLoading, totalCount }: LoadMoreButtonProps) {
  return (
    <div className="flex flex-col items-center space-y-4 py-8">
      <div className="text-center">
        <p className="text-gray-600 mb-2">
          Mostrando {totalCount} productos en total
        </p>
        <p className="text-sm text-gray-500">
          ¿Quieres ver más productos populares?
        </p>
      </div>
      
      <button
        onClick={onLoadMore}
        disabled={isLoading}
        className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
      >
        <div className="flex items-center space-x-2">
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Cargando productos...</span>
            </>
          ) : (
            <>
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>Cargar 12 productos más</span>
            </>
          )}
        </div>
        
        {!isLoading && (
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        )}
      </button>
      
      <div className="text-xs text-gray-400 text-center max-w-md">
        Los productos se generan dinámicamente para simular la experiencia de MercadoLibre
      </div>
    </div>
  );
}