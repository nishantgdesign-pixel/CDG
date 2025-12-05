import React from 'react';
import Button from '../components/ui/Button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { LOCATIONS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-slate-600 text-lg">We are here to help. Reach out with any questions or schedule your appointment today.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          
          {/* Form Side */}
          <div className="lg:w-1/2 p-8 md:p-12">
            <h2 className="text-2xl font-bold font-serif text-slate-900 mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input type="tel" id="phone" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all outline-none" placeholder="(555) 555-5555" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all outline-none" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-slate-700 mb-2">Preferred Location</label>
                <select id="location" className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all outline-none">
                  <option value="">Select an office...</option>
                  {LOCATIONS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 transition-all outline-none" placeholder="How can we help you?"></textarea>
              </div>

              <Button type="submit" size="lg" fullWidth>Send Message</Button>
            </form>
          </div>

          {/* Info Side */}
          <div className="lg:w-1/2 bg-brand-900 text-white p-8 md:p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold font-serif mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-800 p-3 rounded-xl">
                    <Phone className="text-brand-300" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Call Us</h3>
                    <p className="text-brand-200 mb-2">For appointments and immediate assistance.</p>
                    <a href="tel:1-800-555-0199" className="text-xl font-bold hover:text-brand-300 transition-colors">1-800-555-0199</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="bg-brand-800 p-3 rounded-xl">
                    <Mail className="text-brand-300" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email Us</h3>
                    <p className="text-brand-200 mb-2">For general inquiries and feedback.</p>
                    <a href="mailto:care@cadentalgroup.com" className="text-lg hover:text-brand-300 transition-colors">care@cadentalgroup.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="bg-brand-800 p-3 rounded-xl">
                    <MapPin className="text-brand-300" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Our Offices</h3>
                    <p className="text-brand-200">
                      We have 7 convenient locations.<br/>
                      <a href="/locations" className="underline hover:text-white mt-1 inline-block">View all addresses</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-brand-800">
              <p className="text-brand-300 text-sm">
                If you are experiencing a life-threatening medical emergency, please dial 911 immediately. For urgent dental matters after hours, call our main line for instructions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;