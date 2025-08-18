import React from 'react';
import { Helmet } from 'react-helmet';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Heart, Shield, Leaf } from 'lucide-react';

const AboutPage = () => {
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const values = [
    { icon: Shield, title: 'Premium Quality', description: 'We source only the finest nuts and spices from trusted farms worldwide.' },
    { icon: Heart, title: 'Health & Wellness', description: 'Our products support your journey to a healthier lifestyle.' },
    { icon: Leaf, title: 'Sustainability', description: 'We partner with eco-conscious suppliers and use sustainable packaging.' },
    { icon: Globe, title: 'Global Sourcing', description: 'Bringing you authentic flavors from the world\'s finest growing regions.' }
  ];

  const textRevealVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <>
      <Helmet>
        <title>About Guggulr Global Foods - Our Story & Mission</title>
        <meta name="description" content="Learn about Guggulr Global Foods' journey, mission, and commitment to bringing premium nuts, spices, and healthy products from around the world." />
        <meta property="og:title" content="About Guggulr Global Foods - Our Story & Mission" />
        <meta property="og:description" content="Learn about Guggulr Global Foods' journey, mission, and commitment to bringing premium nuts, spices, and healthy products from around the world." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 overflow-x-hidden">
        <section className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] overflow-hidden">
          <motion.div 
            className="absolute inset-0 z-0 will-change-transform" 
            style={{ y: parallaxY }}
          >
            <img 
              alt="A vibrant collage of spices and nuts from around the world" 
              className="w-full h-full object-cover scale-105" 
              src="https://images.unsplash.com/photo-1636924271402-d639875aa2bb" 
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </motion.div>
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4 sm:px-6 lg:px-8">
            <motion.h1 
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="font-display text-responsive-3xl lg:text-responsive-6xl font-bold mb-3 sm:mb-4 text-shadow-lg"
            >
              Our Story
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="text-responsive lg:text-responsive-xl max-w-3xl leading-relaxed text-shadow"
            >
              From Global Farms to Your Table, with Passion and Integrity.
            </motion.p>
          </div>
        </section>

        <section className="py-12 sm:py-16 lg:py-20 bg-white relative overflow-hidden">
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/30 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-100/30 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div
              variants={textRevealVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="text-center space-y-4 sm:space-y-6 text-gray-600 leading-relaxed"
            >
              <motion.p 
                className="text-responsive lg:text-responsive-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                Guggulr Global Foods was born from a simple yet powerful vision: to make the world's finest nuts, spices, and healthy foods accessible to everyone. Our journey began with a passion for authentic flavors and a commitment to quality that knows no borders.
              </motion.p>
              <motion.p 
                className="text-responsive lg:text-responsive-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                From the almond orchards of California to the saffron fields of Kashmir, we build direct relationships with farmers who share our dedication. Today, Guggulr is a bridge between these amazing producers and health-conscious consumers worldwide.
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-orange-50 to-amber-50 relative overflow-hidden">
          {/* Enhanced background decoration */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl animate-float-soft" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-10 sm:mb-12 lg:mb-16"
            >
              <h2 className="font-display text-responsive-3xl lg:text-responsive-4xl font-bold text-gray-800 mb-3 sm:mb-4">Our Core Values</h2>
              <p className="text-responsive lg:text-responsive-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                These principles guide everything we do, from sourcing to delivery.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  viewport={{ once: true }}
                  className="glass-effect rounded-2xl p-5 sm:p-6 text-center card-professional group"
                >
                  <motion.div 
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg"
                  >
                    <value.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </motion.div>
                  <h3 className="font-semibold text-base sm:text-lg text-gray-800 mb-2 sm:mb-3">{value.title}</h3>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Mobile bottom padding */}
        <div className="h-20 md:h-0" />
      </div>
    </>
  );
};

export default AboutPage;