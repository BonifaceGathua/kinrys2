import React from 'react';
import { Truck, MapPin, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24">
      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592dee58c460?auto=format&fit=crop&q=80&w=1000" 
                alt="Construction Site" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-brown p-8 rounded-3xl shadow-xl hidden md:block max-w-xs">
              <p className="text-white font-medium italic">
                "We don't just fix gypsum; we create masterpieces that define your lifestyle."
              </p>
            </div>
          </div>
          <div>
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 block">About Us</span>
            <h2 className="heading-md mb-6">Your One-Stop Shop for Gypsum Solutions</h2>
            <p className="text-muted mb-6 text-lg">
              Kinrys is a leading supplier of gypsum ceiling materials and drywall systems in Kenya. We provide high-quality gypsum boards, metal studs and channels, ceiling tiles, plasters and installation accessories. Our company supports contractors, developers and homeowners with reliable ceiling solutions that enhance modern interior spaces.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-3">
                <div className="bg-brand-red/10 p-2 rounded-lg text-brand-red">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Reliable Supply</h4>
                  <p className="text-sm text-gray-500">Consistent stock of premium materials.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-brand-red/10 p-2 rounded-lg text-brand-red">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Countrywide Reach</h4>
                  <p className="text-sm text-gray-500">Branches across Kenya for your convenience.</p>
                </div>
              </div>
            </div>
            <p className="text-muted">
              With years of experience in the Kenyan construction industry, we have built a reputation for quality, reliability, and innovation. Our mission is to provide the best building materials and professional services to help our clients achieve their architectural visions.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="heading-md mb-8">Our Values</h2>
          <div className="grid sm:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl">Quality</h3>
              <p className="text-gray-500 text-sm">We only supply and use materials that meet international standards.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl">Integrity</h3>
              <p className="text-gray-500 text-sm">Honest pricing and reliable timelines for every customer.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl">Innovation</h3>
              <p className="text-gray-500 text-sm">Staying ahead with the latest trends in interior design.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
