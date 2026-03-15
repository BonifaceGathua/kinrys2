import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/products';

const Products = () => {
  const [activeTab, setActiveTab] = useState<string>('All');
  
  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filteredProducts = activeTab === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeTab);

  return (
    <div className="pt-24">
      <section className="section-padding bg-brand-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Our Catalog</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Full Product Range</h2>
              <p className="text-white/60">
                We supply a comprehensive range of gypsum boards, metal systems, decorative elements, and construction materials across Kenya.
              </p>
            </div>
            <div className="flex flex-wrap bg-white/5 p-1 rounded-2xl border border-white/10 gap-1">
              {categories.map(category => (
                <button 
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === category ? 'bg-brand-red text-white' : 'text-white/60 hover:text-white'}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div 
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.02 }}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all group"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-2">
                    <h3 className="font-bold text-lg leading-tight mb-1">{product.name}</h3>
                    <span className="text-brand-red font-bold">{product.price}</span>
                  </div>
                  <p className="text-white/40 text-xs mb-4 uppercase tracking-widest">{product.category}</p>
                  <a 
                    href={`https://wa.me/254795226867?text=I'm interested in ${product.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-white/5 border border-white/20 rounded-lg text-xs font-bold hover:bg-brand-red hover:border-brand-red transition-all block text-center"
                  >
                    Inquire via WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bulk Orders */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Need Bulk Materials for a Project?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            We offer special discounted rates for contractors, developers, and large-scale construction projects. Contact our sales team for a customized quote.
          </p>
          <div className="flex justify-center gap-4">
            <a href="tel:+254795226867" className="bg-brand-red text-white px-8 py-4 rounded-full font-bold hover:bg-brand-red/90 transition-all">
              Call Sales Team
            </a>
            <a href="mailto:kinrysindustriesltd@gmail.com" className="bg-white border border-gray-200 text-brand-black px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-all">
              Email Inquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
