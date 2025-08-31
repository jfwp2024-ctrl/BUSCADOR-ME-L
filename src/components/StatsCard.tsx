import React from 'react';
import { TrendingUp, ShoppingCart, DollarSign, Users } from 'lucide-react';

interface StatsCardProps {
  totalProducts: number;
  totalSales: number;
  averagePrice: number;
  topCategory: string;
}

export function StatsCard({ totalProducts, totalSales, averagePrice, topCategory }: StatsCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const stats = [
    {
      label: 'Productos en Ranking',
      value: totalProducts.toString(),
      icon: ShoppingCart,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      label: 'Ventas Totales',
      value: totalSales.toLocaleString(),
      icon: TrendingUp,
      color: 'text-green-600 bg-green-50'
    },
    {
      label: 'Precio Promedio',
      value: formatPrice(averagePrice),
      icon: DollarSign,
      color: 'text-yellow-600 bg-yellow-50'
    },
    {
      label: 'Categoría Top',
      value: topCategory,
      icon: Users,
      color: 'text-purple-600 bg-purple-50'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-center">
            <div className={`p-3 rounded-lg ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}