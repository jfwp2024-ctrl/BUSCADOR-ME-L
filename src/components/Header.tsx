import React from 'react';
import { Search, TrendingUp } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export function Header({ searchTerm, onSearchChange }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-gray-800" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MercadoLibre</h1>
              <p className="text-sm text-gray-600">Productos Más Vendidos</p>
            </div>
          </div>
          
          <div className="flex-1 max-w-lg mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar productos más vendidos..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-sm text-gray-600">Actualizado hace</p>
            <p className="text-sm font-semibold text-gray-900">2 minutos</p>
          </div>
        </div>
      </div>
    </header>
  );
}