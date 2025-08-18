import React from "react";
import { Helmet } from "react-helmet";
import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, Heart, Shield, Leaf } from "lucide-react";

const AboutPage = () => {
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const values = [
    {
      icon: Shield,
      title: "Premium Quality",
      description:
        "We source only the finest nuts and spices from trusted farms worldwide.",
    },
    {
      icon: Heart,
      title: "Health & Wellness",
      description:
        "Our products support your journey to a healthier lifestyle.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "We partner with eco-conscious suppliers and use sustainable packaging.",
    },
    {
      icon: Globe,
      title: "Global Sourcing",
      description:
        "Bringing you authentic flavors from the world’s finest growing regions.",
    },
  ];

  const textRevealVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <>
      <Helmet>
        <title>About Guggulr Global Foods - Our Story & Mission</title>
        <meta
          name="description"
          content="Learn about Guggulr Global Foods' journey, mission, and commitment to bringing premium nuts, spices, and healthy products from around the world."
        />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative h-[60vh] sm:h-[70vh] overflow-hidden">
          <motion.div className="absolute inset-0 z-0" style={{ y: parallaxY }}>
            <img
              alt="Collage of spices and nuts from around the world"
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1636924271402-d639875aa2bb"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </motion.div>

          <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center p-6">
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display font-bold mb-4 text-[clamp(2rem,6vw,4.5rem)] leading-tight"
            >
              Our Story
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-[clamp(1rem,2.5vw,1.5rem)] max-w-3xl"
            >
              From Global Farms to Your Table, with Passion and Integrity.
            </motion.p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              variants={textRevealVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              className="text-center space-y-6 text-gray-700 leading-relaxed text-[clamp(1rem,1.4vw,1.125rem)] max-w-prose mx-auto"
            >
              <p>
                Guggulr Global Foods was born from a simple yet powerful vision:
                to make the world's finest nuts, spices, and healthy foods
                accessible to everyone. Our journey began with a passion for
                authentic flavors and a commitment to quality that knows no
                borders.
              </p>
              <p>
                From the almond orchards of California to the saffron fields of
                Kashmir, we build direct relationships with farmers who share
                our dedication. Today, Guggulr is a bridge between these amazing
                producers and health-conscious consumers worldwide.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 sm:py-20 bg-gradient-to-br from-orange-50 to-amber-50">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-14"
            >
              <h2 className="font-display font-bold text-gray-800 mb-4 text-[clamp(1.8rem,4vw,2.5rem)]">
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These principles guide everything we do, from sourcing to
                delivery.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.article
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="rounded-2xl p-6 text-center bg-white/70 backdrop-blur-md shadow-md 
                            hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-5 transform group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-800 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AboutPage;
