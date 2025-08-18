import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Gift, Heart, Building, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const GiftingPage = () => {
  const { toast } = useToast();

  const giftHampers = [
    {
      id: 1,
      name: 'Luxury Nut Collection',
      description: 'Premium assortment of almonds, cashews, pistachios, and walnuts',
      image: 'Luxury gift box with premium nuts assortment',
      price: '$89.99',
      rating: 4.9,
    },
    {
      id: 2,
      name: 'Spice Master\'s Choice',
      description: 'Exotic spices collection with saffron, cardamom, and premium blends',
      image: 'Elegant spice gift set with golden packaging',
      price: '$124.99',
      rating: 4.8,
    },
    {
      id: 3,
      name: 'Corporate Excellence',
      description: 'Perfect for corporate gifting with branded packaging options',
      image: 'Professional corporate gift hamper with branding',
      price: '$149.99',
      rating: 4.9,
    },
  ];

  const handleCustomizeHamper = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  return (
    <>
      <Helmet>
        <title>Premium Gift Hampers & Corporate Gifting | Guggulr Global Foods</title>
        <meta name="description" content="Discover elegant gift hampers perfect for personal and corporate gifting. Premium nuts, spices, and custom packaging for every special occasion." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-orange-500 to-red-500 text-white py-24 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto relative z-10"
          >
            <Gift className="w-16 h-16 mx-auto mb-6 drop-shadow-md" />
            <h1 className="font-display text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-orange-200">
              Gifting & Hampers
            </h1>
            <p className="text-lg text-orange-100 leading-relaxed">
              Create memorable moments with our elegantly curated gift hampers.  
              Perfect for personal celebrations and corporate excellence.
            </p>
          </motion.div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')] opacity-10" />
        </section>

        {/* Hampers Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {giftHampers.map((hamper, index) => (
                <motion.div
                  key={hamper.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.03 }}
                  className="relative rounded-3xl overflow-hidden backdrop-blur-sm border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-500 group"
                >
                  {/* Image with overlay */}
                  <div className="relative h-64 overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      alt={hamper.name}
                      className="w-full h-full object-cover"
                      src="https://images.unsplash.com/photo-1689009755101-9fa2f09bcc86"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-2xl text-gray-900">{hamper.name}</h3>
                      <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-500">
                        {hamper.price}
                      </span>
                    </div>

                    <p className="text-gray-600 leading-relaxed">{hamper.description}</p>

                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star className="w-5 h-5 fill-current" />
                      <span className="font-medium text-gray-700">{hamper.rating}</span>
                    </div>

                    <Button
                      className="mt-4 w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl shadow-md hover:shadow-xl transition-all"
                      onClick={handleCustomizeHamper}
                    >
                      Customize & Order
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default GiftingPage;
