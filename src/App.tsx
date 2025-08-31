import React from 'react';
import { Header } from './components/Header';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { StatsCard } from './components/StatsCard';
import { LoadMoreButton } from './components/LoadMoreButton';
import { useProducts } from './hooks/useProducts';
import { categories } from './data/mockData';

function App() {
  const {
    products,
    searchTerm,
    setSearchTerm,
    activeCategory,
    setActiveCategory,
    stats,
    loadMoreProducts,
    isLoading,
    totalProductsCount
  } = useProducts();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard de Productos Más Vendidos
          </h2>
          <p className="text-gray-600">
            Descubre los productos con mayor demanda en MercadoLibre
          </p>
        </div>

        <StatsCard {...stats} />

        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {products.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0h-2M4 13h2m-2 0h2m14 0h2m-2 0h2" />
              </svg>
            </div>
            <p className="text-xl font-medium text-gray-900 mb-2">No se encontraron productos</p>
            <p className="text-gray-600">Intenta ajustar los filtros o términos de búsqueda</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {products.length} producto{products.length !== 1 ? 's' : ''} encontrado{products.length !== 1 ? 's' : ''}
              </h3>
              <div className="text-sm text-gray-600">
                Ordenado por número de ventas
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  rank={index + 1}
                />
              ))}
            </div>
            
            <LoadMoreButton
              onLoadMore={() => loadMoreProducts(12)}
              isLoading={isLoading}
              totalCount={totalProductsCount}
            />
          </>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">Datos actualizados en tiempo real desde MercadoLibre</p>
            <p className="text-sm">© 2025 Dashboard de Productos Más Vendidos</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;