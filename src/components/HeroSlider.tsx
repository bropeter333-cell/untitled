import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { HeroMedia } from '../types';
import { api } from '../services/api';
import { ArrowRight, Sparkles, GraduationCap, Award, Play, ChevronLeft, ChevronRight } from 'lucide-react';

export const HeroSlider: React.FC = () => {
  const [slides, setSlides] = useState<HeroMedia[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getHeroMedia().then((data) => {
      setSlides(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const currentSlide = slides[currentIndex] || {
    title: 'Empowering Future Educators with Discipline & Excellence',
    subtitle: 'Methodist College of Education, Akyem Asene Aboabo — Premier Teacher Education College in Ghana.',
    url: '/src/assets/images/metco_hero_campus_1785403089673.jpg',
    ctaText: 'Explore Programmes',
    ctaLink: '/academics'
  };

  return (
    <div className="relative min-h-[580px] sm:min-h-[640px] flex items-center justify-center overflow-hidden bg-slate-950 text-white">
      {/* Background Media */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          {currentSlide.mediaType === 'video' ? (
            <iframe
              src={`${currentSlide.url}?autoplay=1&mute=1&controls=0&loop=1`}
              className="w-full h-full object-cover pointer-events-none opacity-40 scale-125"
              allow="autoplay"
              title="Hero Background Video"
            />
          ) : (
            <img
              src={currentSlide.url}
              alt="METCO Campus Background"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center brightness-[0.45]"
            />
          )}
          {/* Subtle Ghanaian Gold/Teal Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-teal-950/30" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-16 pb-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-950/80 border border-teal-500/40 text-teal-300 text-xs sm:text-sm font-semibold mb-6 shadow-xl backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>METHODIST COLLEGE OF EDUCATION • AKYEM ASENE ABOABO</span>
        </motion.div>

        <motion.h1
          key={`title-${currentIndex}`}
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-serif leading-tight tracking-tight text-white mb-6"
        >
          {currentSlide.title}
        </motion.h1>

        <motion.p
          key={`sub-${currentIndex}`}
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-xl text-slate-200 max-w-3xl mx-auto font-light leading-relaxed mb-8"
        >
          {currentSlide.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to={currentSlide.ctaLink || '/admissions'}
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-500/20 text-sm sm:text-base transition-all hover:scale-105"
          >
            <span>{currentSlide.ctaText || 'Apply Now Online'}</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            to="/academics"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 backdrop-blur-md text-sm sm:text-base transition-all"
          >
            <GraduationCap className="w-5 h-5 text-teal-300" />
            <span>Academic Programmes</span>
          </Link>
        </motion.div>
      </div>

      {/* Slide Navigation Buttons */}
      {slides.length > 1 && (
        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 z-20 flex justify-between pointer-events-none">
          <button
            onClick={() => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            className="pointer-events-auto p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % slides.length)}
            className="pointer-events-auto p-3 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Slide Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-6 z-20 flex items-center gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === currentIndex ? 'w-8 bg-amber-400' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
