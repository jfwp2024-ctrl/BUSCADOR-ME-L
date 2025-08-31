import React from 'react';
import { Star, TrendingUp, TrendingDown, Minus, Truck, Shield } from 'lucide-react';
import { Product } from '../types/Product';

interface ProductCardProps {
  product: Product;
  rank: number;
}

export function ProductCard({ product, rank }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600 bg-green-50';
      case 'down':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <div className="bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-sm font-bold">
            #{rank}
          </div>
        </div>
        {product.discount && (
          <div className="absolute top-3 right-3">
            <div className="bg-red-500 text-white px-2 py-1 rounded-full text-sm font-bold">
              -{product.discount}%
            </div>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
          {product.title}
        </h3>
        
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
          </div>
          <span className="text-gray-300">•</span>
          <span className="text-sm text-gray-600">({product.reviewsCount})</span>
        </div>
        
        <div className="mb-3">
          {product.originalPrice && (
            <p className="text-sm text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </p>
          )}
          <p className="text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>
        </div>
        
        <div className="flex items-center justify-between mb-3">
          <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs ${getTrendColor(product.trend)}`}>
            {getTrendIcon(product.trend)}
            <span className="font-medium">{product.salesCount.toLocaleString()} vendidos</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-600">
          <span className="truncate">{product.seller}</span>
          <div className="flex items-center space-x-2">
            {product.isFreeShipping && (
              <div className="flex items-center space-x-1 text-green-600">
                <Truck className="w-3 h-3" />
                <span>Gratis</span>
              </div>
            )}
            {product.isFullAd && (
              <div className="flex items-center space-x-1 text-blue-600">
                <Shield className="w-3 h-3" />
                <span>Full</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}