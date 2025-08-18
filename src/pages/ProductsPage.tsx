import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useCategory } from '@/context/CategoryContext';
import QuoteModal from '@/components/QuoteModal';

<<<<<<< HEAD
type ProductType = {
  id: number;
  name: string;
  tagline: string;
  image: string;
  price: string;
};

const products: { [key: string]: ProductType[] } = {
  nuts: [
    { id: 1, name: 'Premium Almonds', tagline: "California's finest", image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c', price: '$24.99' },
    { id: 2, name: 'Cashew Delight', tagline: 'Creamy & nutritious', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836', price: '$32.99' },
    { id: 3, name: 'Pistachio Paradise', tagline: 'Turkish excellence', image: 'https://images.unsplash.com/photo-1464306076886-debede1a9b11', price: '$45.99' },
    { id: 4, name: 'Walnut Wonder', tagline: 'Brain food supreme', image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc', price: '$28.99' },
    { id: 5, name: 'Date Delights', tagline: "Nature's candy", image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca', price: '$22.99' },
    { id: 6, name: 'Mixed Nuts Premium', tagline: 'Perfect combination', image: 'https://images.unsplash.com/photo-1506089676908-3592f7389d4d', price: '$35.99' },
  ],
  spices: [
    { id: 7, name: 'Saffron Gold', tagline: "Kashmir's treasure", image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836', price: '$89.99' },
    { id: 8, name: 'Cardamom Elite', tagline: 'Queen of spices', image: 'https://images.unsplash.com/photo-1464306076886-debede1a9b11', price: '$28.99' },
    { id: 9, name: 'Cinnamon Bark', tagline: 'Sweet & aromatic', image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c', price: '$18.99' },
    { id: 10, name: 'Black Pepper Premium', tagline: 'King of spices', image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca', price: '$24.99' },
    { id: 11, name: 'Clove Essence', tagline: 'Aromatic intensity', image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc', price: '$16.99' },
    { id: 12, name: 'Turmeric Gold', tagline: 'Golden healing', image: 'https://images.unsplash.com/photo-1506089676908-3592f7389d4d', price: '$14.99' },
  ]
};

const ProductsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
=======
const ProductsPage = () => {
  const [viewMode, setViewMode] = useState('grid');
>>>>>>> 0a3580764529c9668cb7b8eb6c6a8eefe7d94610
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();
  const { activeCategory } = useCategory();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);

  const filteredProducts = products[activeCategory].filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.tagline.toLowerCase().includes(searchTerm.toLowerCase())
  );

<<<<<<< HEAD
  const handleQuickView = (product: ProductType) => {
=======
  const filteredProducts = products[activeCategory].filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.tagline.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleQuickView = (product) => {
>>>>>>> 0a3580764529c9668cb7b8eb6c6a8eefe7d94610
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>{`${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} - Premium Quality | Guggulr Global Foods`}</title>
        <meta name="description" content={`Explore our premium ${activeCategory} collection. Sourced globally, quality guaranteed. Perfect for snacking, cooking, and gifting.`} />
<<<<<<< HEAD
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Hero / Banner */}
        <section className="relative bg-gradient-to-r from-orange-600 via-red-500 to-rose-500 text-white py-16 sm:py-20 lg:py-24 xl:py-28 overflow-hidden">
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-orange-400 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-400 rounded-full blur-3xl animate-float-soft" />
          </div>
          <div className="relative max-w-7xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 drop-shadow-lg"
            >
              Our Products
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="text-lg sm:text-xl text-orange-100 max-w-2xl mx-auto leading-relaxed"
            >
              Discover a curated collection of premium nuts, dry fruits, and exotic spices,
              sourced globally for quality, luxury, and taste.
            </motion.p>
          </div>
        </section>

        {/* Controls + Products */}
        <div className="max-w-7xl mx-auto py-8 sm:py-12 lg:py-16">
          {/* Search & Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row justify-between items-center mb-8 gap-4"
          >
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 min-w-[220px] sm:min-w-[300px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 shadow-sm bg-white/70 focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                className="rounded-xl border-orange-300 text-orange-600 hover:bg-orange-50 w-11 h-11"
              >
                <Filter className="w-5 h-5" />
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white/70">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 transition-all ${
                    viewMode === 'grid'
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  aria-label="Grid view"
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 transition-all ${
                    viewMode === 'list'
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  aria-label="List view"
                >
                  <List className="w-5 h-5" />
                </button>
=======
        <meta property="og:title" content={`${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} - Premium Quality | Guggulr Global Foods`} />
        <meta property="og:description" content={`Explore our premium ${activeCategory} collection. Sourced globally, quality guaranteed. Perfect for snacking, cooking, and gifting.`} />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
  {/* Hero / Banner */}
  <section className="relative bg-gradient-to-r from-orange-600 via-red-500 to-rose-500 text-white py-16 sm:py-20 lg:py-24 xl:py-28 overflow-hidden">
    {/* Decorative Blobs */}
    <div className="absolute inset-0 opacity-30">
      <div className="absolute -top-10 sm:-top-20 lg:-top-32 -left-10 sm:-left-20 lg:-left-32 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-orange-400 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-0 right-0 w-64 sm:w-96 lg:w-[28rem] h-64 sm:h-96 lg:h-[28rem] bg-red-400 rounded-full blur-3xl animate-float-soft" />
    </div>
    <div className="relative max-w-7xl mx-auto container-responsive text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="heading-primary text-responsive-3xl lg:text-responsive-5xl font-extrabold mb-4 sm:mb-6 lg:mb-8 drop-shadow-lg text-shadow-lg"
      >
        Our Products
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="body-text text-responsive lg:text-responsive-lg text-orange-100 max-w-2xl mx-auto leading-relaxed"
      >
        Discover a curated collection of premium nuts, dry fruits, and exotic spices,
        sourced globally for quality, luxury, and taste.
      </motion.p>
    </div>
  </section>

  {/* Controls + Products */}
  <div className="max-w-7xl mx-auto container-responsive py-12 sm:py-16 lg:py-20">
    {/* Search & Filters */}
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col lg:flex-row justify-between items-center mb-8 sm:mb-10 lg:mb-12 space-y-4 lg:space-y-0 gap-4 lg:gap-6"
    >
      <div className="flex items-center gap-responsive w-full lg:w-auto">
        <div className="relative flex-1 lg:min-w-[300px] xl:min-w-[400px]">
          <Search className="absolute left-3 lg:left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-200 group-focus-within:text-orange-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 sm:pl-10 lg:pl-12 pr-4 lg:pr-6 py-2.5 sm:py-3 lg:py-4 rounded-xl lg:rounded-2xl border border-gray-200 shadow-sm bg-white/70 backdrop-blur-md focus:ring-2 focus:ring-orange-500 focus:border-transparent input-professional text-sm sm:text-base lg:text-lg group"
          />
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl lg:rounded-2xl border-orange-300 text-orange-600 hover:bg-orange-50 hover-scale btn-hover-lift w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 focus-ring-enhanced interactive-element"
          >
            <Filter className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </Button>
        </motion.div>
      </div>
      
      <div className="flex items-center gap-responsive">
        <div className="flex border border-gray-200 rounded-xl lg:rounded-2xl overflow-hidden shadow-sm bg-white/70 backdrop-blur-md">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('grid')}
            className={`p-2 sm:p-2.5 lg:p-3 transition-all duration-300 interactive-element focus-ring-enhanced ${
              viewMode === 'grid'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Grid className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setViewMode('list')}
            className={`p-2 sm:p-2.5 lg:p-3 transition-all duration-300 interactive-element focus-ring-enhanced ${
              viewMode === 'list'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <List className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
          </motion.button>
        </div>
        
        {/* Results count */}
        <span className="caption-text text-sm lg:text-base text-gray-600 font-medium hidden sm:block">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
        </span>
      </div>
    </motion.div>

    {/* No results message */}
    {filteredProducts.length === 0 && (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-16 sm:py-20 lg:py-24"
      >
        <div className="w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-6 lg:mb-8 bg-gray-100 rounded-full flex items-center justify-center card-hover-float">
          <Search className="w-8 h-8 lg:w-10 lg:h-10 text-gray-400" />
        </div>
        <h3 className="heading-secondary text-xl lg:text-2xl font-semibold text-gray-700 mb-2 lg:mb-3">No products found</h3>
        <p className="body-text text-gray-500 mb-4 lg:mb-6 text-base lg:text-lg">Try adjusting your search terms or browse all products</p>
        <Button
          onClick={() => setSearchTerm('')}
          className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white btn-hover-lift focus-ring-enhanced"
        >
          Clear Search
        </Button>
      </motion.div>
    )}

    {/* Product Grid */}
    <AnimatePresence mode="wait">
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className={`grid gap-10 ${
          viewMode === 'grid'
            ? 'responsive-grid-auto'
            : 'grid-cols-1'
        }`}
      >
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            className={`relative rounded-2xl sm:rounded-3xl lg:rounded-[2rem] overflow-hidden bg-white/70 backdrop-blur-md shadow-md card-professional card-hover-float cursor-pointer group border border-gray-100/50 interactive-element focus-ring-enhanced ${
              viewMode === 'list' ? 'flex items-center gap-4 sm:gap-6 lg:gap-8' : ''
            }`}
            tabIndex={0}
          >
            {/* Hover glow effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-100/30 via-transparent to-red-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl lg:rounded-[2rem] -z-10" />
            
            {/* Image */}
            <div
              className={`${
                viewMode === 'list' ? 'w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 xl:w-56 xl:h-56 flex-shrink-0' : 'h-48 sm:h-56 lg:h-64 xl:h-72'
              } overflow-hidden relative image-hover-scale`}
            >
              {/* Image overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <img
                src="https://images.unsplash.com/photo-1635865165118-917ed9e20936"
                alt={product.name}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-115 group-hover:rotate-1 gpu-accelerated"
                loading="lazy"
              />
              {/* Premium badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                className="absolute top-2 sm:top-3 lg:top-4 right-2 sm:right-3 lg:right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs sm:text-sm font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full shadow-md z-20 interactive-element hover:scale-110 transition-transform duration-300"
              >
                Premium
              </motion.div>
            </div>

            {/* Content */}
            <div className={`p-4 sm:p-6 lg:p-8 ${viewMode === 'list' ? 'flex-1' : ''} relative z-10`}>
              <div className="flex justify-between items-start mb-3 lg:mb-4">
                <h3 className="heading-secondary font-semibold text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-800 group-hover:text-orange-600 transition-colors duration-300">
                  {product.name}
                </h3>
                <span className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  {product.price}
                </span>
              </div>

              <p className="body-text text-gray-600 mb-4 sm:mb-6 lg:mb-8 text-sm sm:text-base lg:text-lg">{product.tagline}</p>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:gap-4">
                <motion.div 
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }}
                  className="flex-1"
                >
                  <Button
                    className="w-full rounded-xl lg:rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-md btn-professional btn-hover-lift text-sm sm:text-base lg:text-lg py-2 sm:py-2.5 lg:py-3 focus-ring-enhanced"
                    onClick={() => handleQuickView(product)}
                  >
                    Ask for Quote
                  </Button>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }}
                  className="flex-1"
                >
                  <Link to={`/product/${product.id}`} className="block">
                    <Button
                      variant="outline"
                      className="w-full rounded-xl lg:rounded-2xl border-orange-300 text-orange-600 hover:bg-orange-50 hover:border-orange-400 transition-all duration-300 text-sm sm:text-base lg:text-lg py-2 sm:py-2.5 lg:py-3 focus-ring-enhanced btn-hover-lift"
                    >
                      View Details
                    </Button>
                  </Link>
                </motion.div>
>>>>>>> 0a3580764529c9668cb7b8eb6c6a8eefe7d94610
              </div>
              <span className="text-sm text-gray-600 font-medium hidden sm:block">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
            </div>
          </motion.div>

<<<<<<< HEAD
          {/* No results message */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
              <p className="text-gray-500 mb-4 text-base">Try adjusting your search terms or browse all products</p>
              <Button
                onClick={() => setSearchTerm('')}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white"
              >
                Clear Search
              </Button>
            </motion.div>
          )}

          {/* Product Grid/List */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + viewMode}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className={`grid gap-8 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                  : 'grid-cols-1'
              }`}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  whileHover={{
                    y: -10,
                    scale: 1.04,
                    boxShadow: '0 8px 32px rgba(255, 102, 0, 0.12)'
                  }}
                  className={`relative rounded-2xl overflow-hidden bg-white/80 shadow-md cursor-pointer group border border-gray-100 transition-all duration-300 ${
                    viewMode === 'list' ? 'flex items-center gap-6' : ''
                  }`}
                  tabIndex={0}
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-orange-100/30 via-transparent to-red-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10" />
                  
                  {/* Image */}
                  <div
                    className={`${
                      viewMode === 'list' ? 'w-32 h-32 flex-shrink-0' : 'h-48'
                    } overflow-hidden relative`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                      loading="lazy"
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                      className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-20"
                    >
                      Premium
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''} relative z-10`}>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-base md:text-lg text-gray-800 group-hover:text-orange-600 transition-colors">
                        {product.name}
                      </h3>
                      <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3 text-sm">{product.tagline}</p>
                    <div className="flex flex-col gap-2">
                      <Button
                        className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md"
                        onClick={() => handleQuickView(product)}
                      >
                        Ask for Quote
                      </Button>
                      <Link to={`/product/${product.id}`}>
                        <Button
                          variant="outline"
                          className="w-full rounded-xl border-orange-300 text-orange-600 hover:bg-orange-50"
                        >
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Load More */}
          {filteredProducts.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mt-12"
            >
              <Button
                size="lg"
                className="rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white px-10 py-4 shadow-lg"
                onClick={() =>
                  toast({
                    title: "🚧 Load More Coming Soon!",
                    description:
                      "This feature isn't ready yet, but you can request it in your next prompt. 🚀",
                  })
                }
              >
                Load More Products
              </Button>
            </motion.div>
          )}
        </div>

        {/* Mobile bottom padding */}
        <div className="h-20 sm:h-24 md:h-0" />
      </div>
=======
    {/* Load More */}
    {filteredProducts.length > 0 && (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mt-12 sm:mt-14 lg:mt-16"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            size="lg"
            className="rounded-xl lg:rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 sm:px-10 lg:px-12 py-3 lg:py-4 shadow-lg btn-professional btn-hover-lift text-sm sm:text-base lg:text-lg focus-ring-enhanced"
            onClick={() =>
              toast({
                title: "🚧 Load More Coming Soon!",
                description:
                  "This feature isn't ready yet, but you can request it in your next prompt. 🚀",
              })
            }
          >
            Load More Products
          </Button>
        </motion.div>
      </motion.div>
    )}
  </div>
  
  {/* Mobile bottom padding */}
  <div className="h-20 sm:h-24 md:h-0" />
</div>
>>>>>>> 0a3580764529c9668cb7b8eb6c6a8eefe7d94610

      {selectedProduct && (
        <QuoteModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          product={selectedProduct} 
        />
      )}
    </>
  );
};

export default ProductsPage;