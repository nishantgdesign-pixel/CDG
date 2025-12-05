import React from 'react';
import { LOCATIONS } from '../constants';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import Button from '../components/ui/Button';

const Locations: React.FC = () => {
  return (
    <div className="pt-24 pb-12 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Our Locations</h1>
          <p className="text-slate-600 text-lg">California Dental Group serves communities across Los Angeles and San Bernardino counties. Find the office closest to you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {LOCATIONS.map((loc) => (
            <div key={loc.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition-shadow overflow-hidden border border-slate-100 flex flex-col md:flex-row">
              {/* Map Preview (Static for demo) */}
              <div className="w-full md:w-2/5 h-48 md:h-auto bg-slate-200 relative">
                 <iframe 
                   src={loc.mapUrl} 
                   width="100%" 
                   height="100%" 
                   style={{border:0}} 
                   allowFullScreen={false} 
                   loading="lazy" 
                   className="absolute inset-0 w-full h-full grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all"
                 />
              </div>

              {/* Details */}
              <div className="p-8 w-full md:w-3/5 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold font-serif text-slate-900 mb-1">{loc.name}</h2>
                  <p className="text-brand-600 font-medium mb-4 text-sm uppercase tracking-wide">{loc.city}, CA</p>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3 text-slate-600">
                      <MapPin size={20} className="text-brand-500 shrink-0 mt-1" />
                      <span>{loc.address}<br/>{loc.city}, CA {loc.zip}</span>
                    </div>
                    
                    <div className="flex items-center gap-3 text-slate-600">
                      <Phone size={20} className="text-brand-500 shrink-0" />
                      <a href={`tel:${loc.phone}`} className="hover:text-brand-600">{loc.phone}</a>
                    </div>
                    
                    <div className="flex items-start gap-3 text-slate-600">
                      <Clock size={20} className="text-brand-500 shrink-0 mt-1" />
                      <div className="text-sm">
                        {loc.hours.map((h, i) => <div key={i}>{h}</div>)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-auto">
                   <Button size="sm" fullWidth>Book Appointment</Button>
                   <Button variant="secondary" size="sm" className="px-3" title="Get Directions">
                     <Navigation size={18} />
                   </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Locations;