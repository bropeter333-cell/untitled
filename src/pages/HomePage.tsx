import React from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { StatsSection } from '../components/StatsSection';
import { PrincipalWelcome } from '../components/PrincipalWelcome';
import { ProgrammesSection } from '../components/ProgrammesSection';
import { NewsEventsSection } from '../components/NewsEventsSection';
import { GallerySection } from '../components/GallerySection';
import { CoCurricularSection } from '../components/CoCurricularSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0">
      <HeroSlider />
      <StatsSection />
      <PrincipalWelcome />
      <ProgrammesSection />
      <NewsEventsSection />
      <GallerySection />
      <CoCurricularSection />
      <TestimonialsSection />

      {/* Google Maps & Campus Location Section */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-teal-700 dark:text-amber-400 uppercase tracking-widest">
              VISIT OUR CAMPUS
            </span>
            <h2 className="text-3xl font-bold font-serif text-slate-900 dark:text-white">
              Location & Directions — Akyem Asene Aboabo
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4 bg-slate-50 dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700">
              <h3 className="font-bold text-lg font-serif text-slate-900 dark:text-white">
                Methodist College of Education Campus
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>Akyem Asene Aboabo, Birim Central Municipality, Eastern Region, Ghana</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>+233 24 456 7890 / +233 20 123 4567</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>info@metco.edu.gh / registrar@metco.edu.gh</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Monday – Friday: 8:00 AM – 5:00 PM GMT</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 h-72 rounded-3xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-700">
              <iframe
                title="METCO Google Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3968.123456789!2d-0.9876543!3d5.8765432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwNTInMzUuNiJOIDDCsDU5JzE1LjUiVw!5e0!3m2!1sen!2sgh!4v1620000000000!5m2!1sen!2sgh"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
