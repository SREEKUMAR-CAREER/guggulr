import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { useCategory } from '@/context/CategoryContext';
import QuoteModal from '@/components/QuoteModal';

const ProductsPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const { toast } = useToast();
  const { activeCategory } = useCategory();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = {
    nuts: [
      { id: 1, name: 'Premium Almonds', tagline: 'California\'s finest', image: 'Premium California almonds with rich flavor', price: '$24.99' },
      { id: 2, name: 'Cashew Delight', tagline: 'Creamy & nutritious', image: 'Creamy cashews from Kerala farms', price: '$32.99' },
      { id: 3, name: 'Pistachio Paradise', tagline: 'Turkish excellence', image: 'Turkish pistachios with natural taste', price: '$45.99' },
      { id: 4, name: 'Walnut Wonder', tagline: 'Brain food supreme', image: 'Fresh walnuts with omega-3 richness', price: '$28.99' },
      { id: 5, name: 'Date Delights', tagline: 'Nature\'s candy', image: 'Medjool dates with natural sweetness', price: '$22.99' },
      { id: 6, name: 'Mixed Nuts Premium', tagline: 'Perfect combination', image: 'Premium mixed nuts assortment', price: '$35.99' },
    ],
    spices: [
      { id: 7, name: 'Saffron Gold', tagline: 'Kashmir\'s treasure', image: 'Premium Kashmir saffron threads', price: '$89.99' },
      { id: 8, name: 'Cardamom Elite', tagline: 'Queen of spices', image: 'Green cardamom pods from Western Ghats', price: '$28.99' },
      { id: 9, name: 'Cinnamon Bark', tagline: 'Sweet & aromatic', image: 'Ceylon cinnamon sticks with sweet aroma', price: '$18.99' },
      { id: 10, name: 'Black Pepper Premium', tagline: 'King of spices', image: 'Malabar black pepper with intense flavor', price: '$24.99' },
      { id: 11, name: 'Clove Essence', tagline: 'Aromatic intensity', image: 'Whole cloves with rich aroma', price: '$16.99' },
      { id: 12, name: 'Turmeric Gold', tagline: 'Golden healing', image: 'Organic turmeric powder with curcumin', price: '$14.99' },
    ]
  };

  const handleQuickView = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <>

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
  {/* Hero / Banner */}
  <section className="relative bg-gradient-to-r from-orange-600 via-red-500 to-rose-500 text-white py-20 overflow-hidden">
    {/* Decorative Blobs */}
    <div className="absolute inset-0 opacity-30">
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-orange-400 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-400 rounded-full blur-3xl animate-pulse" />
    </div>
    <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="font-display text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg"
      >
        Our Products
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="text-lg md:text-xl text-orange-100 max-w-2xl mx-auto leading-relaxed"
      >
        Discover a curated collection of premium nuts, dry fruits, and exotic spices,
        sourced globally for quality, luxury, and taste.
      </motion.p>
    </div>
  </section>

  {/* Controls + Products */}
  <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
    {/* Search & Filters */}
    <div className="flex flex-col lg:flex-row justify-between items-center mb-10 space-y-4 lg:space-y-0">
      <div className="flex items-center space-x-4 w-full lg:w-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 shadow-sm bg-white/70 backdrop-blur-md focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
          />
        </div>
        <Button
          variant="outline"
          size="icon"
          className="rounded-xl border-orange-300 text-orange-600 hover:bg-orange-50"
        >
          <Filter className="w-5 h-5" />
        </Button>
        <div className="flex border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 transition ${
              viewMode === 'grid'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 transition ${
              viewMode === 'list'
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    {/* Product Grid */}
    <AnimatePresence mode="wait">
      <motion.div
        key={activeCategory}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className={`grid gap-10 ${
          viewMode === 'grid'
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1'
        }`}
      >
        {products[activeCategory].map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            whileHover={{
              y: -10,
              scale: 1.02,
              boxShadow: '0 25px 60px -15px rgba(0,0,0,0.2)',
            }}
            className={`relative rounded-3xl overflow-hidden bg-white/70 backdrop-blur-md shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer group ${
              viewMode === 'list' ? 'flex items-center' : ''
            }`}
          >
            {/* Image */}
            <div
              className={`${
                viewMode === 'list' ? 'w-48 h-48 flex-shrink-0' : 'h-64'
              } overflow-hidden`}
            >
              <img
                src="https://images.unsplash.com/photo-1635865165118-917ed9e20936"
                alt={product.name}
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-xl text-gray-800 group-hover:text-orange-600 transition">
                  {product.name}
                </h3>
                <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  {product.price}
                </span>
              </div>

              <p className="text-gray-600 mb-6">{product.tagline}</p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  className="flex-1 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-md"
                  onClick={() => handleQuickView(product)}
                >
                  Ask for Quote
                </Button>
                <Link to={`/product/${product.id}`} className="flex-1">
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
    <div className="text-center mt-14">
      <Button
        size="lg"
        className="rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-10 shadow-lg"
        onClick={() =>
          toast({
            title: "🚧 Load More Coming Soon!",
            description:
              "This feature isn’t ready yet, but you can request it in your next prompt. 🚀",
          })
        }
      >
        Load More Products
      </Button>
    </div>
  </div>
</div>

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