import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/products';

const Services = () => {
  return (
    <div className="pt-24">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">What We Do</span>
          <h2 className="heading-md mb-4">Our Professional Services</h2>
          <p className="text-muted max-w-2xl mx-auto">
            We provide comprehensive ceiling and drywall solutions, from material supply to professional installation and technical support.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-2 gap-12">
          {SERVICES.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl border border-gray-100 shadow-lg hover:shadow-xl transition-all group flex gap-8 items-start"
            >
              <div className="w-20 h-20 bg-gray-50 rounded-2xl flex-shrink-0 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-brand-black text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-8">Why Choose Kinrys for Your Installation?</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-6 h-6 bg-brand-red rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Skilled Artisans</h4>
                  <p className="text-white/60">Our team consists of highly trained professionals with years of experience in gypsum works.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-6 h-6 bg-brand-red rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Timely Delivery</h4>
                  <p className="text-white/60">We respect your timelines and ensure projects are completed as scheduled.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-6 h-6 bg-brand-red rounded-full flex-shrink-0 mt-1"></div>
                <div>
                  <h4 className="font-bold text-xl mb-2">Quality Guarantee</h4>
                  <p className="text-white/60">We use only premium materials and follow best practices for a durable finish.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000" 
              alt="Installation Work" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
