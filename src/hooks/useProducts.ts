import { useState, useMemo } from 'react';
import { Product } from '../types/Product';
import { mockProducts, generateAdditionalProducts } from '../data/mockData';

export function useProducts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [allProducts, setAllProducts] = useState<Product[]>(mockProducts);
  const [isLoading, setIsLoading] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(product => product.category === activeCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.seller.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort by sales count (descending)
    return filtered.sort((a, b) => b.salesCount - a.salesCount);
  }, [searchTerm, activeCategory, allProducts]);

  const stats = useMemo(() => {
    const totalProducts = filteredProducts.length;
    const totalSales = filteredProducts.reduce((sum, product) => sum + product.salesCount, 0);
    const averagePrice = filteredProducts.reduce((sum, product) => sum + product.price, 0) / totalProducts || 0;
    
    // Find top category
    const categoryCount = filteredProducts.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const topCategory = Object.entries(categoryCount).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A';
    const categoryNames = {
      electronics: 'Electrónicos',
      home: 'Hogar',
      fashion: 'Moda',
      sports: 'Deportes',
      books: 'Libros',
      beauty: 'Belleza',
      automotive: 'Autos'
    } as Record<string, string>;

    return {
      totalProducts,
      totalSales,
      averagePrice,
      topCategory: categoryNames[topCategory] || 'N/A'
    };
  }, [filteredProducts]);

  const loadMoreProducts = async (count: number = 12) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newProducts = generateAdditionalProducts(count, allProducts.length + 1);
    setAllProducts(prev => [...prev, ...newProducts]);
    setIsLoading(false);
  };

  return {
    products: filteredProducts,
    searchTerm,
    setSearchTerm,
    activeCategory,
    setActiveCategory,
    stats,
    loadMoreProducts,
    isLoading,
    totalProductsCount: allProducts.length
  };
}