import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const QuoteModal = ({ isOpen, onClose, product }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    quantity: '10',
    message: `I'm interested in a quote for ${product.name}.`
  });
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.quantity) {
      toast({
        title: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }
    
    const quoteRequests = JSON.parse(localStorage.getItem('quoteRequests') || '[]');
    const newRequest = {
      ...formData,
      productName: product.name,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    quoteRequests.push(newRequest);
    localStorage.setItem('quoteRequests', JSON.stringify(quoteRequests));

    toast({
      title: "Quote Request Sent!",
      description: "We've received your request and will get back to you shortly."
    });
    onClose();
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  const modalVariants = {
    hidden: { opacity: 0, y: -30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1, 
      transition: { 
        type: 'spring', 
        stiffness: 400, 
        damping: 25,
        duration: 0.4
      } 
    },
    exit: { 
      opacity: 0, 
      y: 30, 
      scale: 0.9, 
      transition: { duration: 0.2 } 
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl p-6 sm:p-8 lg:p-10 glass-effect rounded-2xl sm:rounded-3xl lg:rounded-[2rem] border border-white/20 shadow-2xl backdrop-blur-xl card-hover-float"
            variants={modalVariants}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button 
              onClick={onClose} 
              className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 text-gray-600 hover:text-gray-900 transition-all duration-300 hover:scale-110 hover:rotate-90 p-1 lg:p-2 rounded-full hover:bg-gray-100 interactive-element focus-ring-enhanced"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
            </motion.button>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h2 className="heading-primary text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 lg:mb-3">Request a Quote</h2>
              <p className="body-text text-gray-600 mb-4 sm:mb-6 lg:mb-8 text-sm sm:text-base lg:text-lg">For <span className="font-semibold text-orange-600">{product.name}</span></p>
            </motion.div>
            
            <motion.form 
              onSubmit={handleSubmit} 
              className="space-y-3 sm:space-y-4 lg:space-y-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {[
                { name: 'name', type: 'text', placeholder: 'Your Name *', required: true },
                { name: 'email', type: 'email', placeholder: 'Your Email *', required: true },
                { name: 'company', type: 'text', placeholder: 'Company Name (Optional)', required: false },
                { name: 'quantity', type: 'number', placeholder: 'Quantity (e.g., 10kg) *', required: true },
              ].map((field, index) => (
                <motion.div
                  key={field.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                >
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    className="w-full px-3 sm:px-4 lg:px-5 py-2.5 sm:py-3 lg:py-4 bg-white/60 border border-gray-300 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent input-professional text-sm sm:text-base lg:text-lg focus-ring-enhanced"
                    required={field.required}
                  />
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Additional Message"
                  className="w-full px-3 sm:px-4 lg:px-5 py-2.5 sm:py-3 lg:py-4 bg-white/60 border border-gray-300 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none input-professional text-sm sm:text-base lg:text-lg focus-ring-enhanced"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-3 sm:py-4 lg:py-5 btn-professional btn-hover-lift text-sm sm:text-base lg:text-lg focus-ring-enhanced group"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mr-2 lg:mr-3 transition-transform duration-300 group-hover:translate-x-1" />
                  Submit Request
                </Button>
              </motion.div>
            </motion.form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;