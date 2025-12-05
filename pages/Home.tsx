import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, Shield, CheckCircle, Clock } from 'lucide-react';
import Button from '../components/ui/Button';
import { SERVICES, TESTIMONIALS, LOCATIONS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-50">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-100/50 rounded-bl-[100px] -z-10 hidden lg:block" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-100 shadow-sm text-brand-700 text-sm font-medium">
                <Star size={14} fill="currentColor" />
                Voted Best Dental Group 2024
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
                Experience the <span className="text-brand-600">Future</span> of Dental Care
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                We combine state-of-the-art technology with compassionate care to create healthy, beautiful smiles for you and your family.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="shadow-brand-300/50 shadow-xl">Book Appointment</Button>
                <Link to="/locations">
                  <Button variant="secondary" size="lg">Find a Location</Button>
                </Link>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                   {[1,2,3,4].map(i => (
                     <img key={i} src={`https://picsum.photos/50/50?random=${i}`} alt="Patient" className="w-10 h-10 rounded-full border-2 border-white" />
                   ))}
                </div>
                <div className="text-sm font-medium text-slate-600">
                  <span className="text-brand-700 font-bold">2,000+</span> happy smiles created this year.
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
               <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-brand-900/10">
                 <img 
                   src="https://picsum.photos/800/600?random=10" 
                   alt="Dentist treating patient" 
                   className="w-full h-auto object-cover"
                 />
               </div>
               {/* Decorative elements */}
               <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-teal/10 rounded-full blur-3xl -z-0" />
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-400/10 rounded-full blur-3xl -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Mock Logos */}
             <span className="text-xl font-bold font-serif">Invisalign</span>
             <span className="text-xl font-bold font-serif">Zoom!</span>
             <span className="text-xl font-bold font-serif">ADA Member</span>
             <span className="text-xl font-bold font-serif">CareCredit</span>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Comprehensive Dental Services</h2>
            <p className="text-slate-600">From routine checkups to complex full-mouth reconstructions, our specialists cover every aspect of your oral health under one roof.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service) => (
              <div key={service.id} className="group p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-brand-100/50 transition-all duration-300 border border-slate-100">
                <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {/* Icons are handled in constants, simplifying here for demo */}
                  <Shield size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 line-clamp-3">{service.shortDescription}</p>
                <Link to="/services" className="inline-flex items-center text-brand-600 font-medium hover:gap-2 transition-all">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
               <Button variant="outline" size="lg">View All Services</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
               <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Why Patients Choose California Dental Group</h2>
               <p className="text-slate-300 mb-8 text-lg">We believe dentistry should be personal, accessible, and high-quality. Here is how we make a difference.</p>
               
               <div className="space-y-6">
                 {[
                   { title: '7 Convenient Locations', desc: 'Accessible care across Los Angeles and San Bernardino counties.' },
                   { title: 'Multi-Specialty Team', desc: 'No need for referrals. We have specialists in-house.' },
                   { title: 'Modern Technology', desc: 'Digital X-rays, intraoral cameras, and laser dentistry for comfort.' },
                   { title: 'Flexible Financing', desc: 'We work with most insurance and offer payment plans.' }
                 ].map((item, idx) => (
                   <div key={idx} className="flex gap-4">
                     <div className="mt-1 bg-brand-600 rounded-full p-1 h-fit">
                       <CheckCircle size={16} className="text-white" />
                     </div>
                     <div>
                       <h4 className="font-bold text-lg">{item.title}</h4>
                       <p className="text-slate-400">{item.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl">
                <div className="flex items-center justify-between mb-8">
                   <h3 className="text-2xl font-serif font-bold">Patient Stories</h3>
                   <div className="flex gap-1">
                     {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#FCD34D" className="text-yellow-400" />)}
                   </div>
                </div>
                <div className="space-y-6">
                  {TESTIMONIALS.map((t) => (
                    <div key={t.id} className="bg-white/10 p-4 rounded-xl">
                      <p className="italic text-slate-300 mb-3">"{t.text}"</p>
                      <div className="text-sm font-medium text-brand-300">— {t.author}, {t.location}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Finder */}
      <section className="py-24 bg-brand-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">Find an Office Near You</h2>
              <p className="text-slate-600">With 7 locations across Southern California, exceptional dental care is always within reach.</p>
            </div>
            <Link to="/locations" className="mt-4 md:mt-0">
               <Button>View All Locations</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LOCATIONS.map((loc) => (
              <div key={loc.id} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col h-full">
                <h3 className="font-bold text-xl text-slate-900 mb-2">{loc.city}</h3>
                <p className="text-slate-500 text-sm mb-4 flex-grow">{loc.address}<br/>{loc.city}, CA {loc.zip}</p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock size={16} className="text-brand-500" />
                    <span>{loc.hours[0]}</span>
                  </div>
                </div>

                <a href={`tel:${loc.phone}`} className="block w-full text-center py-2 rounded-lg bg-brand-50 text-brand-700 font-medium hover:bg-brand-100 transition-colors mb-2">
                  Call {loc.phone}
                </a>
                <Link to="/contact" className="block w-full text-center py-2 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors">
                  Details & Map
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-brand-600 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
             <div className="relative z-10 max-w-3xl mx-auto">
               <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready to Transform Your Smile?</h2>
               <p className="text-brand-100 text-lg mb-8">Schedule your visit today. New patients are always welcome!</p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <Button variant="secondary" size="lg">Book Online Now</Button>
                 <a href="tel:1-800-555-0199" className="inline-flex items-center justify-center px-8 py-3.5 text-lg font-medium text-white border-2 border-white/30 rounded-full hover:bg-white/10 transition-colors">
                   Call (800) 555-0199
                 </a>
               </div>
             </div>
             {/* Background circles */}
             <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
             <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;