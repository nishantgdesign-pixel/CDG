import React from 'react';
import { DOCTORS } from '../constants';
import { Award, GraduationCap, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24">
      {/* Mission */}
      <section className="bg-white pb-20 pt-10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img src="https://picsum.photos/800/800?random=50" alt="Team Meeting" className="rounded-[40px] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500" />
            </div>
            <div className="lg:w-1/2">
              <h4 className="text-brand-600 font-bold uppercase tracking-widest mb-2">Our Story</h4>
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">Dentistry with a Personal Touch</h1>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Founded by Dr. Kamran Sahabi, California Dental Group has been a pillar of oral health in our community for over two decades. What started as a single practice has grown into a network of seven state-of-the-art locations, all driven by a single mission: to provide accessible, high-quality dental care to everyone.
                </p>
                <p>
                  We believe that visiting the dentist shouldn't be stressful. That's why we have cultivated an environment that feels more like a wellness center than a clinic. From our friendly front-desk staff to our expert specialists, every team member is dedicated to your comfort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-50 py-24">
        <div className="container mx-auto px-4 md:px-6">
           <div className="text-center max-w-2xl mx-auto mb-16">
             <h2 className="text-3xl font-serif font-bold text-slate-900">Our Core Values</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
               <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Heart size={32} />
               </div>
               <h3 className="text-xl font-bold mb-4">Patient-First Care</h3>
               <p className="text-slate-600">We listen first, then treat. Your comfort, concerns, and goals drive every decision we make.</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
               <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <Award size={32} />
               </div>
               <h3 className="text-xl font-bold mb-4">Excellence & Integrity</h3>
               <p className="text-slate-600">We hold ourselves to the highest clinical standards and are transparent about treatments and costs.</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
               <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-6">
                 <GraduationCap size={32} />
               </div>
               <h3 className="text-xl font-bold mb-4">Continuous Learning</h3>
               <p className="text-slate-600">Our team constantly trains in the latest dental technologies and techniques to serve you better.</p>
             </div>
           </div>
        </div>
      </section>

      {/* Meet the Doctors */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-serif font-bold text-slate-900 text-center mb-16">Meet Our Specialists</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {DOCTORS.map((doctor) => (
              <div key={doctor.id} className="group">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/10 transition-colors z-10" />
                  <img src={doctor.imageUrl} alt={doctor.name} className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-slate-900">{doctor.name}</h3>
                <p className="text-brand-600 font-medium mb-3">{doctor.title}</p>
                <p className="text-slate-600 mb-4 text-sm leading-relaxed">{doctor.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {doctor.specialties.map((spec, i) => (
                    <span key={i} className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;