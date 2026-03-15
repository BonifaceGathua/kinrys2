import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Truck, HardHat, Award, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, SERVICES } from '../data/products';

const Home = () => {
  const featured = PRODUCTS.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
            alt="Modern Interior" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-black/70"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <span className="inline-block text-brand-red font-bold uppercase tracking-widest text-xs mb-4">
              We are gypsum people
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Leading <span className="text-brand-red">Gypsum Supplier</span> & Drywall Systems
            </h1>
            <p className="text-base md:text-lg text-white/70 mb-8 leading-relaxed">
              High-quality gypsum boards, metal studs, and ceiling tiles. Supporting contractors and homeowners with reliable interior solutions across Kenya.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="bg-brand-red text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-red/90 transition-all flex items-center gap-2 group">
                Our Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-6 py-3 rounded-full text-sm font-bold hover:bg-white/20 transition-all">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Featured Items</span>
          <h2 className="heading-md mb-4">Top Quality Materials</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Explore our most popular gypsum boards and drywall accessories.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-xl">{product.name}</h3>
                  <span className="text-brand-red font-bold">{product.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-6">{product.category}</p>
                <Link to="/products" className="inline-flex items-center gap-2 text-brand-red font-bold hover:gap-4 transition-all">
                  View All Products <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brief About */}
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=1000" 
              alt="Construction Site" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Who We Are</span>
            <h2 className="heading-md mb-6">Your One-Stop Shop for Gypsum Solutions</h2>
            <p className="text-muted mb-8 text-lg">
              Kinrys is a leading supplier of gypsum ceiling materials and drywall systems in Kenya. We provide high-quality materials and professional installation services to enhance modern interior spaces.
            </p>
            <Link to="/about" className="bg-brand-red text-white px-8 py-4 rounded-full font-bold hover:bg-brand-red/90 transition-all inline-block">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
