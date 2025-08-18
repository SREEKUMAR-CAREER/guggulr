import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Gift, Leaf, Truck, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { useCategory } from "@/context/CategoryContext";
import { ProductCircle } from "@/components/ui/product-circle";
import { FeatureCard } from "@/components/ui/feature-card";
import nutsBackground from "@/assets/nuts-background.jpg";
import giftBox from "@/assets/gift-box.jpg";
import mixedNuts from "@/assets/mixed-nuts.jpg";
import dates from "@/assets/dates.jpg";
import pistachios from "@/assets/pistachios.jpg";

const HomePage = () => {
  const { activeCategory, setActiveCategory } = useCategory();
  const { toast } = useToast();

  const featuredProducts = {
    nuts: [
      {
        id: 1,
        name: "Premium Almonds",
        desc: "Premium California almonds with rich flavor",
        image: dates,
        price: "$24.99",
      },
      {
        id: 2,
        name: "Cashew Delight",
        desc: "Creamy cashews from Kerala farms",
        image: dates,
        price: "$32.99",
      },
      {
        id: 3,
        name: "Pistachio Paradise",
        desc: "Turkish pistachios with natural taste",
        image: dates,
        price: "$45.99",
      },
    ],
    spices: [
      {
        id: 4,
        name: "Saffron Gold",
        desc: "Premium Kashmir saffron threads",
        image: dates,
        price: "$89.99",
      },
      {
        id: 5,
        name: "Cardamom Elite",
        desc: "Green cardamom pods from Western Ghats",
        image: dates,
        price: "$28.99",
      },
      {
        id: 6,
        name: "Cinnamon Bark",
        desc: "Ceylon cinnamon sticks with sweet aroma",
        image: dates,
        price: "$18.99",
      },
    ],
  };

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "The quality is exceptional! Best nuts I've ever tasted.",
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "Perfect for corporate gifting. Our clients loved the hampers!",
    },
    {
      name: "Emily Davis",
      rating: 5,
      text: "Fresh spices that transformed my cooking completely.",
    },
  ];

  const handleExplore = () => {
    toast({
      title:
        "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Guggulr Global Foods - Premium Nuts, Spices & Gift Hampers</title>
        <meta name="description" content="Discover premium nuts, exotic spices, and elegant gift hampers from around the world. Quality guaranteed, globally sourced, locally loved." />
        <meta property="og:title" content="Guggulr Global Foods - Premium Nuts, Spices & Gift Hampers" />
        <meta property="og:description" content="Discover premium nuts, exotic spices, and elegant gift hampers from around the world. Quality guaranteed, globally sourced, locally loved." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section
          className="min-h-screen relative overflow-hidden will-change-transform gpu-accelerated"
          style={{
            backgroundImage: `url(${nutsBackground})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        >
          {/* Overlay with smooth gradient & glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--warm-brown)]/80 via-[var(--nuts-brown)]/70 to-[var(--warm-brown)]/90 backdrop-blur-[2px] backdrop-professional">
            {/* Animated overlay particles */}
            <div className="absolute top-1/4 left-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-orange-400/30 rounded-full animate-float" />
            <div className="absolute top-3/4 right-1/4 w-3 h-3 sm:w-4 sm:h-4 bg-red-400/20 rounded-full animate-float-soft" />
            <div className="absolute bottom-1/4 left-1/3 w-1 h-1 sm:w-2 sm:h-2 bg-yellow-400/40 rounded-full animate-float-gentle" />
            <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 bg-purple-400/25 rounded-full animate-float [animation-delay:1s]" />
          </div>

          <div className="relative z-10 container mx-auto container-responsive py-16 sm:py-20 lg:py-28 xl:py-32">
            {/* Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-responsive-lg items-center min-h-[80vh] lg:min-h-[70vh]">
              {/* Product Circles */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8 sm:space-y-12 lg:space-y-16 order-2 lg:order-1"
              >
                <div className="flex justify-center mb-6 sm:mb-10 lg:mb-12">
                  <ProductCircle
                    image={giftBox}
                    alt="Premium gift box with burgundy ribbon"
                    size="lg"
                    className="animate-float-soft shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_50px_rgba(249,115,22,0.3)] transition-shadow duration-500 card-hover-float"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 xl:gap-10 justify-items-center">
                  <ProductCircle
                    image={dates}
                    alt="Fresh Medjool dates"
                    size="sm"
                    className="hover:scale-110 hover:rotate-3 transition-all duration-500 hover:shadow-lg card-hover-float"
                  />
                  <ProductCircle
                    image={mixedNuts}
                    alt="Mixed premium nuts"
                    size="md"
                    className="-mt-4 sm:-mt-8 lg:-mt-10 hover:rotate-6 hover:scale-105 transition-all duration-500 hover:shadow-xl card-hover-float"
                  />
                  <ProductCircle
                    image={pistachios}
                    alt="Shelled pistachios"
                    size="sm"
                    className="hover:scale-110 hover:-rotate-3 transition-all duration-500 hover:shadow-lg card-hover-float"
                  />
                </div>
              </motion.div>

              {/* Text + Features */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-8 sm:space-y-10 lg:space-y-12 order-1 lg:order-2"
              >
                <div className="text-center lg:text-left space-y-6 lg:space-y-8">
                  <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="heading-primary text-responsive-4xl lg:text-responsive-6xl font-extrabold tracking-tight text-foreground drop-shadow-md leading-tight"
                  >
                    Guggulr
                    <br />
                    <span className="text-accent relative inline-block">
                      Global Foods
                      {/* Accent underline glow */}
                      <motion.span 
                        className="absolute -bottom-1 sm:-bottom-2 lg:-bottom-3 left-0 w-full h-0.5 sm:h-1 lg:h-1.5 bg-accent rounded-full shadow-sm"
                        animate={{ 
                          boxShadow: [
                            "0 0 10px rgba(249, 115, 22, 0.5)",
                            "0 0 20px rgba(249, 115, 22, 0.8)",
                            "0 0 10px rgba(249, 115, 22, 0.5)"
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </span>
                  </h1>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="bg-accent/90 backdrop-blur-md px-4 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-4 lg:py-5 rounded-full inline-block shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 border border-orange-200/30 card-hover-float"
                  >
                    <p className="text-accent-foreground font-semibold text-base sm:text-lg lg:text-xl xl:text-2xl tracking-wide">
                      Nuts for your desk! Gifts for their heart!
                    </p>
                  </motion.div>
                </div>

                {/* Feature Cards */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
                >
                  <motion.div
                    whileHover={{ y: -8, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <FeatureCard
                      title="Your Gifting Journey Starts Here"
                      image={giftBox}
                      alt="Premium gift packaging"
                      className="h-40 sm:h-48 lg:h-52 xl:h-56 card-professional card-hover-float"
                    />
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <FeatureCard
                      title="Your Quality Day Begins Here"
                      image={mixedNuts}
                      alt="Premium mixed nuts"
                      className="h-40 sm:h-48 lg:h-52 xl:h-56 card-professional card-hover-float"
                    />
                  </motion.div>
                </div>

                {/* CTA Button */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="flex justify-center lg:justify-start pt-6 sm:pt-8 lg:pt-10"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <Button
                      variant="explore"
                      size="lg"
                      className="text-base sm:text-lg lg:text-xl px-6 sm:px-8 lg:px-10 xl:px-12 py-4 sm:py-6 lg:py-7 group relative overflow-hidden rounded-2xl shadow-lg btn-professional btn-hover-lift focus-ring-enhanced"
                      onClick={handleExplore}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        Explore
                        <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6 group-hover:translate-x-2 transition-transform duration-300" />
                      </span>
                      {/* Enhanced button background glow */}
                      <span className="absolute inset-0 bg-gradient-to-r from-accent via-pink-500 to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-lg" />
                      <span className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
<section className="relative py-12 sm:py-16 lg:py-20 xl:py-24 bg-gradient-to-b from-white via-orange-50/60 to-white overflow-hidden">
  {/* Background Glow */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] lg:w-[500px] xl:w-[600px] h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[600px] bg-orange-300/20 rounded-full blur-3xl opacity-30 animate-pulse-glow" />

  <div className="max-w-7xl mx-auto container-responsive relative z-10">
    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
      className="text-center mb-12 sm:mb-16 lg:mb-20"
    >
      <h2 className="heading-primary text-responsive-3xl lg:text-responsive-4xl font-extrabold text-gray-900 tracking-tight mb-4 sm:mb-6 lg:mb-8">
        Explore Our <span className="gradient-text">Collections</span>
      </h2>
      <p className="body-text text-responsive lg:text-responsive-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
        Toggle between{" "}
        <span className="font-semibold">premium nuts</span> and
        <span className="font-semibold"> exotic spices</span> to
        discover nature’s finest treasures ✨
      </p>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: "auto" }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-4 sm:mt-6 lg:mt-8 w-20 sm:w-28 lg:w-36 xl:w-40 h-1 lg:h-1.5 mx-auto bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-sm"
      />
    </motion.div>

    {/* Toggle */}
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="flex justify-center mb-10 sm:mb-14 lg:mb-16"
    >
      <div className="relative flex bg-white/80 backdrop-blur-lg rounded-full shadow-lg p-1 lg:p-1.5 border border-orange-100/50 card-hover-float">
        {["spices", "nuts"].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`relative px-4 sm:px-6 lg:px-10 xl:px-12 py-2 sm:py-2.5 lg:py-3 xl:py-3.5 rounded-full font-semibold transition-all duration-300 z-10 hover-scale focus-ring-enhanced interactive-element text-sm sm:text-base lg:text-lg ${
              activeCategory === cat ? "text-white" : "text-gray-600"
            }`}
          >
            <span className="font-bold tracking-wide">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
          </button>
        ))}
        {/* Highlight */}
        <motion.div
          layoutId="category-highlight"
          className="absolute top-1 bottom-1 left-1 lg:left-1.5 w-1/2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg border border-orange-400/30"
          animate={{ x: activeCategory === "spices" ? "0%" : "100%" }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      </div>
    </motion.div>

    {/* Products Grid */}
    <motion.div
      key={activeCategory}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="responsive-grid-auto stagger-children-fast"
    >
      {featuredProducts[activeCategory].map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          whileHover={{ y: -12, scale: 1.03 }}
          viewport={{ once: true, amount: 0.2 }}
          className="group relative bg-white/80 backdrop-blur-xl rounded-2xl lg:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-4 sm:p-6 lg:p-8 border border-gray-100 hover:border-orange-200 card-professional card-hover-float"
        >
          {/* Glow on hover */}
          <div className="absolute inset-0 rounded-2xl lg:rounded-3xl bg-gradient-to-tr from-orange-200/30 via-transparent to-red-200/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl -z-10" />

          {/* Product Image */}
          <div className="overflow-hidden rounded-xl lg:rounded-2xl mb-4 sm:mb-5 lg:mb-6 relative image-hover-scale">
            <img
              alt={product.name}
              src={product.image}
              className="w-full h-40 sm:h-48 lg:h-56 xl:h-64 object-cover rounded-xl lg:rounded-2xl"
            />
            {/* Floating badge */}
            <motion.span 
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              className="absolute top-2 sm:top-3 lg:top-4 left-2 sm:left-3 lg:left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs sm:text-sm font-bold px-2 sm:px-3 lg:px-4 py-1 lg:py-1.5 rounded-full shadow-md hover:scale-110 transition-transform duration-300 interactive-element"
            >
              New
            </motion.span>
          </div>

          {/* Title + Desc */}
          <h3 className="heading-secondary font-extrabold text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-900 mb-2 lg:mb-3 group-hover:text-orange-600 transition-colors duration-300">
            {product.name}
          </h3>
          <p className="body-text text-gray-600 text-sm sm:text-base lg:text-lg mb-3 sm:mb-4 lg:mb-5 line-clamp-2 leading-relaxed">
            {product.desc}
          </p>

          {/* Price + Button */}
          <div className="flex justify-between items-center gap-3">
            <span className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-extrabold gradient-text drop-shadow-sm">
              {product.price}
            </span>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="sm"
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-lg rounded-full px-4 sm:px-5 lg:px-6 xl:px-8 py-2 lg:py-2.5 btn-professional btn-hover-lift text-sm lg:text-base focus-ring-enhanced"
              >
                View
              </Button>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>

        {/* Why Choose Guggulr */}
        <section className="py-12 sm:py-16 lg:py-20 xl:py-24 relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100">
          {/* Decorative blurred circles */}
          <div className="absolute top-0 left-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-orange-200/40 rounded-full blur-3xl -z-10 animate-float-gentle" />
          <div className="absolute bottom-0 right-0 w-64 sm:w-96 lg:w-[28rem] h-64 sm:h-96 lg:h-[28rem] bg-amber-200/40 rounded-full blur-3xl -z-10 animate-float-soft" />

          <div className="max-w-7xl mx-auto container-responsive relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
              className="text-center mb-12 sm:mb-16 lg:mb-20"
            >
              <h2 className="heading-primary text-responsive-3xl lg:text-responsive-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 lg:mb-8">
                Why Choose{" "}
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  Guggulr?
                </span>
              </h2>
              <p className="body-text text-responsive lg:text-responsive-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
                We deliver more than just products – we deliver trust, quality,
                and a touch of elegance to every experience.
              </p>
            </motion.div>

            <div className="responsive-grid-auto stagger-children">
              {[
                {
                  icon: Leaf,
                  title: "100% Natural",
                  desc: "Pure, preservative-free ingredients for a healthier you.",
                },
                {
                  icon: CheckCircle,
                  title: "Premium Quality",
                  desc: "Handpicked from the world’s finest farms.",
                },
                {
                  icon: Gift,
                  title: "Perfect Gifting",
                  desc: "Luxurious hampers designed to impress on every occasion.",
                },
                {
                  icon: Truck,
                  title: "Fast Delivery",
                  desc: "Freshness guaranteed with quick, reliable shipping.",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="group bg-white/70 backdrop-blur-xl shadow-lg rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-10 text-center card-professional card-hover-float"
                >
                  <motion.div 
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto mb-4 sm:mb-6 lg:mb-8 flex items-center justify-center rounded-3xl bg-gradient-to-tr from-orange-500 to-red-500 text-white shadow-md interactive-element"
                  >
                    <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12" />
                  </motion.div>
                  <h3 className="heading-secondary font-semibold text-lg sm:text-xl lg:text-2xl text-gray-900 mb-2 sm:mb-3 lg:mb-4">
                    {feature.title}
                  </h3>
                  <p className="body-text text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Reviews */}
<section className="py-16 sm:py-20 lg:py-24 xl:py-28 relative bg-gradient-to-br from-orange-50 via-white to-orange-100">
  {/* Decorative background accents */}
  <div className="absolute -top-10 sm:-top-20 lg:-top-32 -right-16 sm:-right-32 lg:-right-40 w-[20rem] sm:w-[30rem] lg:w-[35rem] h-[20rem] sm:h-[30rem] lg:h-[35rem] bg-orange-200/30 rounded-full blur-3xl -z-10 animate-float" />
  <div className="absolute -bottom-12 sm:-bottom-24 lg:-bottom-32 -left-16 sm:-left-32 lg:-left-40 w-[18rem] sm:w-[28rem] lg:w-[32rem] h-[18rem] sm:h-[28rem] lg:h-[32rem] bg-red-200/30 rounded-full blur-3xl -z-10 animate-float-soft" />

  <div className="max-w-7xl mx-auto container-responsive">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, amount: 0.3 }}
      className="text-center mb-12 sm:mb-16 lg:mb-20 xl:mb-24"
    >
      <h2 className="heading-primary text-responsive-3xl lg:text-responsive-4xl font-extrabold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-4 sm:mb-6 lg:mb-8">
        What Our Customers Say
      </h2>
      <p className="body-text text-responsive lg:text-responsive-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
        Thousands of happy customers trust <span className="font-semibold text-orange-600">Guggulr</span> 
        for unmatched quality, luxury, and taste. Here’s what they have to say:
      </p>
    </motion.div>

    {/* Testimonials Grid */}
    <div className="responsive-grid-auto stagger-children">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.15 }}
          whileHover={{ y: -8, scale: 1.02 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative bg-white shadow-lg rounded-3xl lg:rounded-[2rem] p-6 sm:p-8 lg:p-10 text-center card-professional card-hover-float group"
        >
          {/* Glowing gradient border */}
          <div className="absolute inset-0 rounded-3xl lg:rounded-[2rem] bg-gradient-to-br from-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10" />

          {/* Star rating */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
            className="flex justify-center mb-4 sm:mb-5 lg:mb-6 gap-1"
          >
            {[...Array(testimonial.rating)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 + i * 0.05 }}
                whileHover={{ scale: 1.2, rotate: 10 }}
              >
                <Star className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-yellow-400 fill-current drop-shadow-md transition-transform duration-200 interactive-element" />
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonial Text */}
          <p className="body-text text-gray-700 mb-4 sm:mb-6 lg:mb-8 italic text-base sm:text-lg lg:text-xl leading-relaxed">
            “{testimonial.text}”
          </p>

          {/* Customer Info */}
          <div className="flex flex-col items-center">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center text-white font-bold text-base sm:text-lg lg:text-xl mb-3 lg:mb-4 shadow-md interactive-element"
            >
              {testimonial.name[0]}
            </motion.div>
            <p className="font-semibold text-gray-900 text-base sm:text-lg lg:text-xl">
              {testimonial.name}
            </p>
            <span className="caption-text text-sm lg:text-base text-gray-500">Verified Customer</span>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


        {/* CTA Section */}
        <section className="relative py-16 sm:py-20 lg:py-24 xl:py-28 bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 overflow-hidden">
          {/* Decorative Glow Blobs */}
          <div className="absolute -top-10 sm:-top-20 lg:-top-32 -left-10 sm:-left-20 lg:-left-32 w-40 sm:w-60 lg:w-80 h-40 sm:h-60 lg:h-80 bg-white/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-orange-400/30 rounded-full blur-3xl animate-float-soft" />

          <div className="relative max-w-5xl mx-auto container-responsive text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.3 }}
              className="space-y-6 sm:space-y-8 lg:space-y-10"
            >
              {/* Heading */}
              <h2 className="heading-primary text-responsive-3xl lg:text-responsive-5xl font-extrabold text-white drop-shadow-lg text-shadow-lg">
                Taste the Future of{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-100">
                  Premium Quality
                </span>
              </h2>

              {/* Subtitle */}
              <p className="body-text text-responsive lg:text-responsive-lg text-orange-100/90 max-w-2xl mx-auto leading-relaxed">
                Discover world-class nuts, exotic spices, and elegant gift
                hampers. Elevate your snacking and gifting game with{" "}
                <span className="font-semibold text-white">
                  Guggulr Global Foods.
                </span>
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 lg:gap-6 justify-center pt-4 sm:pt-6 lg:pt-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link to="/products">
                    <Button
                      size="lg"
                      className="relative bg-white text-orange-600 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 text-base sm:text-lg lg:text-xl font-semibold rounded-xl lg:rounded-2xl shadow-lg hover:shadow-orange-200/50 hover:bg-orange-50 btn-professional btn-hover-lift w-full sm:w-auto focus-ring-enhanced group"
                    >
                      Shop Now
                      <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="relative border-2 border-white text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 text-base sm:text-lg lg:text-xl font-semibold rounded-xl lg:rounded-2xl hover:bg-white hover:text-orange-600 btn-professional btn-hover-lift shadow-lg w-full sm:w-auto focus-ring-enhanced"
                    onClick={handleExplore}
                  >
                    Request Quote
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mobile bottom padding to account for fixed navigation */}
        <div className="h-20 sm:h-24 md:h-0" />
      </div>
    </>
  );
};

export default HomePage;
