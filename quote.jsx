import React, { useState } from 'react';
import { motion } from 'framer-motion';

function Quote() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'standard',
    propertySize: '',
    date: '',
    details: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateEstimate = () => {
    if (!formData.propertySize) return 0;
    const size = parseFloat(formData.propertySize);
    if (isNaN(size) || size <= 0) return 0;

    let rate = 0;
    switch (formData.serviceType) {
      case 'standard': rate = 0.10; break;
      case 'deep': rate = 0.15; break;
      case 'move': rate = 0.20; break;
      case 'office': rate = 0.12; break;
      case 'post-construction': rate = 0.25; break;
      default: rate = 0.10;
    }
    
    return (size * rate).toFixed(2);
  };

  const estimatedPrice = calculateEstimate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Quote Request Submitted:', formData);
    alert('Thank you! Your quote request has been received. We will contact you shortly.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      serviceType: 'standard',
      propertySize: '',
      date: '',
      details: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl w-full bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="bg-[#5E7AC4] py-8 px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Get a Free Cleaning Quote
          </h2>
          <p className="mt-4 text-lg text-blue-100">
            Tell us about your space and we'll provide a customized estimate within 24 hours.
          </p>
        </div>
        
        <div className="p-8 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-y-6 gap-x-8 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <div className="mt-1">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-[#5E7AC4] focus:border-[#5E7AC4] border-gray-300 rounded-md border outline-none"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <div className="mt-1">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-[#5E7AC4] focus:border-[#5E7AC4] border-gray-300 rounded-md border outline-none"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <div className="mt-1">
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-[#5E7AC4] focus:border-[#5E7AC4] border-gray-300 rounded-md border outline-none"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700">
                  Type of Service
                </label>
                <div className="mt-1">
                  <select
                    name="serviceType"
                    id="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-[#5E7AC4] focus:border-[#5E7AC4] border-gray-300 rounded-md border outline-none bg-white"
                  >
                    <option value="standard">Standard Cleaning</option>
                    <option value="deep">Deep Cleaning</option>
                    <option value="move">Move-In/Move-Out</option>
                    <option value="office">Office Cleaning</option>
                    <option value="post-construction">Post-Construction</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="propertySize" className="block text-sm font-medium text-gray-700">
                  Property Size (sq ft)
                </label>
                <div className="mt-1">
                  <input
                    type="number"
                    name="propertySize"
                    id="propertySize"
                    value={formData.propertySize}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-[#5E7AC4] focus:border-[#5E7AC4] border-gray-300 rounded-md border outline-none"
                    placeholder="e.g. 1500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                  Preferred Date
                </label>
                <div className="mt-1">
                  <input
                    type="date"
                    name="date"
                    id="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-[#5E7AC4] focus:border-[#5E7AC4] border-gray-300 rounded-md border outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="details" className="block text-sm font-medium text-gray-700">
                  Additional Details
                </label>
                <div className="mt-1">
                  <textarea
                    name="details"
                    id="details"
                    rows={4}
                    value={formData.details}
                    onChange={handleChange}
                    className="py-3 px-4 block w-full shadow-sm focus:ring-[#5E7AC4] focus:border-[#5E7AC4] border-gray-300 rounded-md border outline-none"
                    placeholder="Any specific instructions or areas you want us to focus on?"
                  />
                </div>
              </div>
            </div>

            {estimatedPrice > 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-blue-50 border border-[#5E7AC4]/30 rounded-xl p-5 mt-8 mb-4 shadow-sm"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Estimated Price</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Based on <span className="font-semibold text-[#5E7AC4]">{formData.propertySize} sq ft</span> for {
                        formData.serviceType === 'move' ? 'Move-In/Move-Out' :
                        formData.serviceType === 'post-construction' ? 'Post-Construction' :
                        formData.serviceType.charAt(0).toUpperCase() + formData.serviceType.slice(1)
                      } cleaning.
                    </p>
                  </div>
                  <div className="text-4xl font-extrabold text-[#3852B4]">
                    ₹{estimatedPrice}
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-blue-200/50">
                  *This is an approximate estimate. Final pricing may vary based on actual property conditions.
                </p>
              </motion.div>
            )}

            <div className="flex justify-end mt-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-[#3852B4] hover:bg-[#2c408e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5E7AC4] transition-colors duration-200"
              >
                Request Quote
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default Quote;
