import React from 'react';
import { FileText, CreditCard, CalendarCheck } from 'lucide-react';
import Button from '../components/ui/Button';
import { INSURANCE_PROVIDERS } from '../constants';

const NewPatients: React.FC = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="bg-brand-600 text-white py-20 mb-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Welcome to the Family</h1>
            <p className="text-brand-100 text-lg">Your first visit is the start of a lifelong relationship with your dental health. Here is everything you need to know to get started.</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Content */}
          <div className="lg:w-2/3 space-y-16">
            
            {/* What to Expect */}
            <section>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-lg">1</div>
                What to Expect
              </h2>
              <div className="prose prose-lg text-slate-600">
                <p>
                  During your first visit, our primary goal is to get to know you and your dental history. We will perform a comprehensive exam, which typically includes:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Digital X-rays to check for hidden issues.</li>
                  <li>A periodontal exam to check gum health.</li>
                  <li>Oral cancer screening.</li>
                  <li>A professional cleaning (in the absence of gum disease).</li>
                  <li>A one-on-one consultation with the doctor to discuss your goals.</li>
                </ul>
                <p className="mt-4">
                  Please allow approximately 90 minutes for your initial appointment.
                </p>
              </div>
            </section>

            {/* Insurance */}
            <section>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-lg">2</div>
                Insurance & Financing
              </h2>
              <p className="text-slate-600 text-lg mb-6">
                We believe quality care should be affordable. We accept most major PPO insurance plans and offer flexible financing options.
              </p>
              
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 mb-8">
                <h3 className="font-bold text-slate-900 mb-4">Accepted Insurance Providers</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {INSURANCE_PROVIDERS.map((ins, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700 text-sm font-medium">
                      <CreditCard size={16} className="text-brand-400" />
                      {ins}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand-50 p-6 rounded-xl flex flex-col sm:flex-row gap-6 items-center">
                 <div className="bg-white p-3 rounded-full shadow-sm">
                   <FileText size={24} className="text-brand-600" />
                 </div>
                 <div>
                   <h4 className="font-bold text-slate-900">No Insurance? No Problem.</h4>
                   <p className="text-slate-600 text-sm">Ask about our in-house membership plan and CareCredit financing options.</p>
                 </div>
                 <Button variant="outline" className="sm:ml-auto">Learn More</Button>
              </div>
            </section>

            {/* Forms */}
            <section>
               <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center text-lg">3</div>
                Patient Forms
              </h2>
              <p className="text-slate-600 mb-6">Save time by filling out your new patient forms online before your visit.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="gap-2">
                  <FileText size={18} /> Complete Online Forms
                </Button>
                <Button variant="secondary" className="gap-2">
                  <FileText size={18} /> Download PDF
                </Button>
              </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                <h3 className="text-xl font-bold font-serif mb-6 text-center">Ready to Schedule?</h3>
                <div className="space-y-4">
                  <Button fullWidth className="gap-2 py-4 text-lg">
                    <CalendarCheck size={20} />
                    Book Appointment
                  </Button>
                  <div className="text-center text-slate-400 text-sm my-2">- OR -</div>
                  <a href="tel:1-800-555-0199" className="block w-full text-center py-3 rounded-full border border-brand-200 text-brand-700 font-medium hover:bg-brand-50 transition-colors">
                    Call (800) 555-0199
                  </a>
                </div>
                <div className="mt-8 pt-8 border-t border-slate-100">
                  <h4 className="font-bold text-sm text-slate-900 mb-2">Checklist for your visit:</h4>
                  <ul className="text-sm text-slate-600 space-y-2">
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5"/> Photo ID</li>
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5"/> Insurance Card</li>
                    <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5"/> List of medications</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NewPatients;