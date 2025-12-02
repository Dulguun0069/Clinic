'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceCard from '@/components/ui/ServiceCard';
import DoctorCard from '@/components/ui/DoctorCard';
import services from '@/data/services.json';
import doctors from '@/data/doctors.json';

export default function Home() {
  const { language, translations } = useLanguage();
  const t = translations[language as keyof typeof translations];

  // Add slider state for doctors
  const [activeDoctor, setActiveDoctor] = useState(0);
  const visibleDoctors = doctors.slice(0, 4);
  const prevDoctor = () => setActiveDoctor((d) => (d - 1 + visibleDoctors.length) % visibleDoctors.length);
  const nextDoctor = () => setActiveDoctor((d) => (d + 1) % visibleDoctors.length);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" style={{ scrollMarginTop: '96px' }} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/hero-bg.svg" 
            alt="Dental clinic" 
            fill 
            className="object-cover opacity-30 dark:opacity-20"
            priority
          />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/70 via-white/30 to-white dark:from-gray-900/80 dark:via-gray-900/40 dark:to-gray-900" />
        <div className="container mx-auto px-4 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary-600 dark:text-primary-400">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/appointment" className="btn-primary">
                {t.hero.bookButton}
              </Link>
              <Link href="#services" className="btn-outline">
                {t.hero.servicesButton}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ scrollMarginTop: '96px' }} className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
              <Image 
                src="/images/about-clinic.png" 
                alt="About our clinic" 
                width={600} 
                height={400} 
                className="rounded-lg shadow-lg"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
              <h2 className="section-title">{t.about.title}</h2>
              <p className="mb-6 text-lg">
                {t.about.description}
              </p>
              <ul className="space-y-3">
                {t.about.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center">
                    <span className="text-primary-600 dark:text-primary-400 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary mt-8 inline-block">
                {t.about.contactButton}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ scrollMarginTop: '96px' }} className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">{t.services.title}</h2>
            <p className="text-xl max-w-3xl mx-auto">
              {t.services.subtitle}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service, index) => (
              <ServiceCard 
                key={index}
                id={service.id}
                title={language === 'mn' ? service.title : service.titleEn}
                description={language === 'mn' ? service.description : service.descriptionEn}
                icon={service.icon}
                image={service.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" style={{ scrollMarginTop: '96px' }} className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">{t.doctors.title}</h2>
            <p className="text-xl max-w-3xl mx-auto">
              {t.doctors.subtitle}
            </p>
          </div>
          
          {/* Slider instead of grid */}
          <div className="max-w-lg mx-auto">
            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label="Previous doctor"
                title="Previous"
                onClick={prevDoctor}
                className="px-3 py-1 rounded-full border border-gray-300 dark:border-gray-600"
              >
                {"<"}
              </button>
              <div className="flex-1">
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={visibleDoctors[activeDoctor].name}
                    initial={{ x: 60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -60, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <DoctorCard 
                      name={visibleDoctors[activeDoctor].name}
                      title={visibleDoctors[activeDoctor].title}
                      specialization={visibleDoctors[activeDoctor].specialization}
                      description={visibleDoctors[activeDoctor].description}
                      image={visibleDoctors[activeDoctor].image}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <button
                type="button"
                aria-label="Next doctor"
                title="Next"
                onClick={nextDoctor}
                className="px-3 py-1 rounded-full border border-gray-300 dark:border-gray-600"
              >
                 {'>'}
               </button>
            </div>
            <div className="flex justify-center gap-2 mt-10">
              {visibleDoctors.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setActiveDoctor(i)}
                  className={`h-2 w-2 rounded-full ${i === activeDoctor ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                />
              ))}
            </div>
          </div>

          
          {/* Removed View All Doctors button */}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" style={{ scrollMarginTop: '96px' }} className="py-20 bg-primary-200 text-purple">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{t.cta.title}</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              {t.cta.description}
            </p>
            <Link href="/appointment" className="btn-white">
              {t.cta.button}
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
