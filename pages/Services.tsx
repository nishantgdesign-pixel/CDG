import React from 'react';
import { SERVICES } from '../constants';
import Button from '../components/ui/Button';
import { Check, ArrowRight, ShieldCheck, Smile, Activity, Zap, Heart, Users } from 'lucide-react';

const iconMap: Record<string, React.FC<any>> = {
  ShieldCheck, Smile, Activity, Zap, Heart, Users
};

const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-12">
      {/* Header */}
      <div className="bg-slate-900 text-white py-16 mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Services</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">World-class dental care tailored to your unique needs. We offer a full spectrum of treatments using the latest technology.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-24">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconName] || Heart;
            const isEven = index % 2 === 0;

            return (
              <div key={service.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`} id={service.id}>
                
                {/* Image / Visual Side */}
                <div className="w-full lg:w-1/2">
                  <div className="relative">
                    <div className={`absolute inset-0 bg-brand-600 rounded-3xl transform ${isEven ? 'rotate-3' : '-rotate-3'} opacity-10`}></div>
                    <img 
                      src={`https://picsum.photos/600/400?random=${index + 20}`} 
                      alt={service.title} 
                      className="rounded-3xl shadow-lg w-full object-cover relative z-10"
                    />
                    <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl z-20 hidden md:block">
                      <Icon size={32} className="text-brand-600" />
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-brand-100 text-brand-700 rounded-lg">
                      <Icon size={24} />
                    </div>
                    <span className="text-brand-600 font-bold tracking-wider uppercase text-sm">Specialized Care</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{service.title}</h2>
                  <p className="text-slate-600 text-lg leading-relaxed">{service.fullDescription}</p>
                  
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h3 className="font-bold text-slate-900 mb-4">Patient Benefits:</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700">
                          <Check size={18} className="text-accent-teal shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <Button className="gap-2">
                      Book Consultation <ArrowRight size={18} />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* FAQ Teaser */}
      <div className="mt-24 bg-brand-50 py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
           <h2 className="text-3xl font-serif font-bold mb-6">Have Questions?</h2>
           <p className="text-slate-600 mb-8 max-w-2xl mx-auto">Unsure which treatment is right for you? Schedule a consultation and our doctors will create a personalized plan.</p>
           <Button variant="outline" size="lg">Contact Us Today</Button>
        </div>
      </div>
    </div>
  );
};

export default Services;