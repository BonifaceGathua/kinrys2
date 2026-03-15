import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Contact = () => {
  const branches = [
    {
      name: 'Nairobi Branch',
      address: 'Nasra Gardens along spine road next to naivas supermarket',
      tel: '+254 795 226 867',
      location: 'P.O Box 850 - 00518 Nairobi',
      mapUrl: null
    },
    {
      name: 'Kitengela Branch',
      address: 'Milimani Area',
      tel: '+254 700 212 860',
      location: 'Kitengela, Kenya',
      mapUrl: 'https://maps.app.goo.gl/qL9wNws8fUrpGTEeA'
    }
  ];

  return (
    <div className="pt-24">
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
            <h2 className="heading-md mb-8">Visit Our Branches or Contact Us</h2>
            
            <div className="space-y-8 mb-12">
              {branches.map((branch) => (
                <div key={branch.name} className="flex gap-6">
                  <div className="bg-white p-4 rounded-2xl shadow-md text-brand-red h-fit">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{branch.name}</h4>
                    <p className="text-gray-500 text-sm mb-2">{branch.address}</p>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-4 text-sm font-medium">
                        <a href={`tel:${branch.tel.replace(/\s/g, '')}`} className="flex items-center gap-1 text-brand-red hover:underline">
                          <Phone className="w-4 h-4" /> {branch.tel}
                        </a>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-500">{branch.location}</span>
                      </div>
                      {branch.mapUrl && (
                        <a 
                          href={branch.mapUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-brand-red hover:underline inline-flex items-center gap-1"
                        >
                          View on Google Maps
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div className="flex gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-md text-brand-red h-fit">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Us</h4>
                  <a href="mailto:kinrysindustriesltd@gmail.com" className="text-gray-500 text-sm hover:text-brand-red transition-colors">
                    kinrysindustriesltd@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="bg-white p-4 rounded-2xl shadow-md text-brand-red h-fit">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Business Hours</h4>
                  <p className="text-gray-500 text-sm">Mon - Sat: 8:00 am - 18:00</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-brand-red hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-brand-red hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-brand-red hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
            <h3 className="text-2xl font-bold mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Phone Number</label>
                  <input type="tel" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" placeholder="+254..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Email Address</label>
                <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Inquiry Type</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all">
                  <option>Material Supply Quote</option>
                  <option>Installation Service</option>
                  <option>Technical Consultation</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Your Message</label>
                <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all" placeholder="Tell us about your project..."></textarea>
              </div>
              <button className="w-full bg-brand-red text-white font-bold py-4 rounded-xl hover:bg-brand-red/90 transition-all shadow-lg shadow-brand-red/20">
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
