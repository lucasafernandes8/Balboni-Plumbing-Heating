/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ContactForm } from './components/ContactForm';
import { StickyCallButton } from './components/StickyCallButton';
import { Icons } from './components/Icons';
import { BUSINESS_INFO, SERVICES, TESTIMONIALS, SERVICE_AREAS, SEO_CONTENT, GALLERY_IMAGES } from './constants';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
    const seo = SEO_CONTENT[currentPage as keyof typeof SEO_CONTENT] || SEO_CONTENT.home;
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setPage={setCurrentPage} />;
      case 'services':
        return <ServicesPage setPage={setCurrentPage} />;
      case 'about':
        return <AboutPage setPage={setCurrentPage} />;
      case 'service-area':
        return <ServiceAreaPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setPage={setCurrentPage} />
      <StickyCallButton />
    </div>
  );
}

// --- PAGE COMPONENTS ---

const HomePage = ({ setPage }: { setPage: (p: string) => void }) => (
  <>
    <Hero setPage={setPage} />
    
    {/* Trust Section */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-4">Local & Family Owned</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-6 leading-tight">
              A Legacy of Honest Service in MetroWest Since 1972
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Balboni Plumbing & Heating isn't just another franchise. We're a family business with deep roots in the community. We restarted the family legacy in 2018 with a simple mission: provide the most reliable, honest, and high-quality plumbing and heating service in MetroWest.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center p-4 bg-blue-50 rounded-xl">
                <Icons.ShieldCheck className="w-8 h-8 text-blue-900 mr-4" />
                <span className="font-bold text-blue-900">Family Owned</span>
              </div>
              <div className="flex items-center p-4 bg-red-50 rounded-xl">
                <Icons.Star className="w-8 h-8 text-red-600 mr-4" />
                <span className="font-bold text-red-600">5-Star Rated</span>
              </div>
            </div>
            <button onClick={() => setPage('about')} className="text-blue-900 font-bold flex items-center hover:text-red-600 transition-colors">
              Learn Our Story <Icons.ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1585131236038-fe811259621c?auto=format&fit=crop&q=80&w=1000" 
              alt="Professional boiler installation" 
              className="rounded-2xl shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -left-8 bg-red-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-black mb-1">50+</p>
              <p className="text-sm font-bold uppercase tracking-wider">Years of Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Services Snapshot */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Our Core Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We specialize in residential plumbing and expert heating solutions. No job is too small, and no boiler is too complex.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600 transition-colors">
                {service.id === 'plumbing' && <Icons.Droplets className="w-8 h-8 text-blue-900 group-hover:text-white" />}
                {service.id === 'heating' && <Icons.Flame className="w-8 h-8 text-blue-900 group-hover:text-white" />}
                {service.id === 'water-heaters' && <Icons.Thermometer className="w-8 h-8 text-blue-900 group-hover:text-white" />}
                {service.id === 'leak-detection' && <Icons.Search className="w-8 h-8 text-blue-900 group-hover:text-white" />}
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">{service.description}</p>
              <button onClick={() => setPage('services')} className="text-red-600 font-bold text-sm flex items-center hover:translate-x-1 transition-transform">
                Details <Icons.ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-20 bg-blue-950 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-8">Why MetroWest Homeowners Choose Balboni</h2>
            <div className="space-y-6">
              {[
                { title: "Local MetroWest Expert", desc: "We aren't a franchise. We live and work right here in Natick." },
                { title: "50+ Years Experience", desc: "Decades of knowledge passed down through generations." },
                { title: "Honest, No-BS Pricing", desc: "Clear quotes and fair rates. No hidden fees, ever." },
                { title: "Fast Response Times", desc: "We know plumbing emergencies can't wait." },
                { title: "Work Done Right", desc: "Precision service that lasts. We stand behind our work." }
              ].map((item, i) => (
                <div key={i} className="flex items-start">
                  <div className="bg-red-600 rounded-full p-1 mr-4 mt-1">
                    <Icons.CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-blue-100 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative p-4">
              <div className="absolute inset-0 bg-red-600 rounded-2xl rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1000" 
                alt="Professional plumbing tools" 
                className="relative z-10 rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">What Your Neighbors Say</h2>
          <div className="flex justify-center space-x-1 mb-4">
            {[1, 2, 3, 4, 5].map(i => <Icons.Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative">
              <Icons.Star className="w-10 h-10 text-red-100 absolute top-4 right-4" />
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{t.text}"</p>
              <div>
                <p className="font-bold text-blue-950">{t.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-20 bg-red-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-black mb-6">Need a Plumber Today?</h2>
        <p className="text-xl mb-10 text-red-50 font-medium">Don't wait for a small leak to become a big flood. Call the local experts.</p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8">
          <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-4xl md:text-6xl font-black hover:scale-105 transition-transform flex items-center">
            <Icons.Phone className="w-10 h-10 md:w-16 md:h-16 mr-4" />
            {BUSINESS_INFO.phone}
          </a>
          <div className="h-12 w-px bg-white/30 hidden md:block"></div>
          <button onClick={() => setPage('contact')} className="bg-white text-red-600 px-10 py-4 rounded-xl font-bold text-xl hover:bg-gray-100 transition-colors shadow-2xl">
            Request Service Online
          </button>
        </div>
      </div>
    </section>
  </>
);

const ServicesPage = ({ setPage }: { setPage: (p: string) => void }) => (
  <div className="pt-24 pb-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6">Expert Plumbing & Heating Services</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We provide a full range of residential services in Natick, Wellesley, and the MetroWest area. From emergency repairs to system upgrades, we do it all with honesty and expertise.
        </p>
      </div>

      <div className="space-y-24">
        {SERVICES.map((service, i) => (
          <div key={service.id} className={`flex flex-col lg:flex-row gap-16 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="flex-1">
              <div className="w-16 h-16 bg-red-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                {service.id === 'plumbing' && <Icons.Droplets className="w-10 h-10" />}
                {service.id === 'heating' && <Icons.Flame className="w-10 h-10" />}
                {service.id === 'water-heaters' && <Icons.Thermometer className="w-10 h-10" />}
                {service.id === 'leak-detection' && <Icons.Search className="w-10 h-10" />}
              </div>
              <h2 className="text-3xl font-bold text-blue-950 mb-4">{service.title}</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {service.longDescription}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {['Emergency Repairs', 'Expert Diagnostics', 'Quality Parts', 'Guaranteed Work'].map((item, idx) => (
                  <li key={idx} className="flex items-center text-gray-700 font-medium">
                    <Icons.CheckCircle className="w-5 h-5 text-red-600 mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
              <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="inline-flex items-center bg-blue-950 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-900 transition-colors">
                Call for {service.title} <Icons.ChevronRight className="w-5 h-5 ml-2" />
              </a>
            </div>
            <div className="flex-1 w-full">
              <img 
                src={i % 2 === 0 ? "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1000" : "https://images.unsplash.com/photo-1585131236038-fe811259621c?auto=format&fit=crop&q=80&w=1000"} 
                alt={service.title} 
                className="rounded-3xl shadow-2xl w-full h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 bg-blue-50 p-12 rounded-3xl text-center">
        <h3 className="text-2xl font-bold text-blue-950 mb-4">Don't See What You Need?</h3>
        <p className="text-gray-600 mb-8 max-w-xl mx-auto">We handle almost any residential plumbing or heating issue. Give us a call and we'll let you know if we can help.</p>
        <button onClick={() => setPage('contact')} className="bg-red-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-red-700 transition-colors">
          Contact Us Today
        </button>
      </div>
    </div>
  </div>
);

const AboutPage = ({ setPage }: { setPage: (p: string) => void }) => (
  <div className="pt-24 pb-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-8">The Balboni Family Story</h1>
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              Plumbing is in our blood. The Balboni name has been associated with quality service in the area since 1972. What started as a small local operation grew into a trusted community staple.
            </p>
            <p>
              After a brief hiatus, the business was restarted in 2018 with a renewed focus on the core values that made us successful in the first place: <span className="text-blue-950 font-bold">Honesty, Reliability, and Expert Craftsmanship.</span>
            </p>
            <div className="bg-red-50 border-l-4 border-red-600 p-6 my-8">
              <h4 className="text-red-600 font-bold text-xl mb-2 flex items-center">
                <Icons.ShieldCheck className="w-6 h-6 mr-2" />
                Family Owned & Operated
              </h4>
              <p className="text-gray-700 italic">
                "We take pride in our work and the relationships we build with our customers. Every job is an opportunity to prove why we've been a trusted name in the community for over 50 years."
              </p>
            </div>
            <p>
              Today, we remain a small, dedicated team. When you call Balboni, you're not getting a dispatcher in a different state—you're getting a local expert who cares about your home as much as you do.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&q=80&w=600" alt="Plumbing history" className="rounded-2xl shadow-lg mt-12" referrerPolicy="no-referrer" />
          <img src="https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=600" alt="Modern plumbing" className="rounded-2xl shadow-lg" referrerPolicy="no-referrer" />
        </div>
      </div>

      <div className="bg-blue-950 text-white p-12 rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <p className="text-5xl font-black text-red-500 mb-2">1972</p>
            <p className="text-lg font-bold">Founded</p>
          </div>
          <div>
            <p className="text-5xl font-black text-red-500 mb-2">100%</p>
            <p className="text-lg font-bold">Local Natick</p>
          </div>
          <div>
            <p className="text-5xl font-black text-red-500 mb-2">50+</p>
            <p className="text-lg font-bold">Years Experience</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ServiceAreaPage = () => (
  <div className="pt-24 pb-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6">Plumbing Service Areas</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We are proud to serve Natick, Wellesley, and the surrounding MetroWest Boston communities. Fast response times for local homeowners.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {SERVICE_AREAS.map((area) => (
          <div key={area.name} className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 hover:border-red-500 transition-colors">
            <div className="flex items-center mb-4">
              <Icons.MapPin className="w-6 h-6 text-red-600 mr-3" />
              <h3 className="text-2xl font-bold text-blue-950">{area.name}, MA</h3>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              {area.description} If you need a reliable plumber in {area.name} for boiler repair or residential plumbing, we are just a phone call away.
            </p>
            <div className="text-sm font-bold text-blue-900 flex items-center">
              <Icons.CheckCircle className="w-4 h-4 mr-2 text-red-600" />
              Same-Day Service Available
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-900 text-white p-12 rounded-3xl overflow-hidden relative">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Don't see your town?</h2>
            <p className="text-lg text-gray-300 mb-8">
              We primarily focus on Natick, Wellesley, and the immediate surrounding towns to ensure we can provide the fastest possible service. If you're just outside our main area, give us a call—we may still be able to help!
            </p>
            <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-red-700 transition-colors inline-block">
              Check Availability: {BUSINESS_INFO.phone}
            </a>
          </div>
          <div className="h-64 bg-gray-800 rounded-2xl flex items-center justify-center border border-gray-700">
            <Icons.MapPin className="w-20 h-20 text-red-600 opacity-50" />
            <span className="ml-4 text-2xl font-bold text-gray-500">MetroWest Boston Map</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="pt-24 pb-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-8">Contact Balboni Plumbing</h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            Need a quote or have a plumbing emergency? We're ready to help. Call us directly for the fastest response, or use the form to request a non-emergency service.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="bg-red-100 p-4 rounded-xl mr-6">
                <Icons.Phone className="w-8 h-8 text-red-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-950 mb-1">Phone</h4>
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-2xl font-black text-red-600 hover:text-red-700 transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
                <p className="text-gray-500 text-sm mt-1">Available for emergency calls</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-blue-100 p-4 rounded-xl mr-6">
                <Icons.MapPin className="w-8 h-8 text-blue-900" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-950 mb-1">Office Address</h4>
                <p className="text-lg text-gray-700">{BUSINESS_INFO.address}</p>
                <p className="text-gray-500 text-sm mt-1">Natick, MA 01760</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="bg-green-100 p-4 rounded-xl mr-6">
                <Icons.CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-blue-950 mb-1">Business Hours</h4>
                <p className="text-lg text-gray-700">Mon - Fri: 8:00 AM - 4:30 PM</p>
                <p className="text-gray-500 text-sm mt-1">Emergency service available 24/7</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <ContactForm />
        </div>
      </div>
      
      <div className="mt-24 h-96 bg-gray-100 rounded-3xl overflow-hidden border border-gray-200 flex items-center justify-center relative">
        <img 
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1200" 
          alt="Map placeholder" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 bg-white p-6 rounded-2xl shadow-xl text-center">
          <Icons.MapPin className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-blue-950">Serving the MetroWest Area</h3>
          <p className="text-gray-600">{BUSINESS_INFO.address}</p>
        </div>
      </div>
    </div>
  </div>
);

const GalleryPage = () => (
  <div className="pt-24 pb-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-950 mb-6">Our Work Gallery</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Take a look at some of our recent plumbing and heating projects. We take pride in our clean, professional installations and thorough maintenance work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {GALLERY_IMAGES.map((image, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-red-500 text-xs font-bold uppercase tracking-widest mb-2">{image.category}</span>
              <h3 className="text-white text-xl font-bold">{image.title}</h3>
            </div>
            <div className="p-4 md:hidden">
               <span className="text-red-600 text-xs font-bold uppercase tracking-widest mb-1 block">{image.category}</span>
               <h3 className="text-blue-950 font-bold">{image.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 bg-red-600 rounded-3xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-6">Ready to start your project?</h2>
        <p className="text-xl text-red-50 mb-8 max-w-2xl mx-auto">
          Whether it's a simple repair or a full system upgrade, we bring the same level of quality and attention to detail to every job.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors">
            Call {BUSINESS_INFO.phone}
          </a>
        </div>
      </div>
    </div>
  </div>
);
