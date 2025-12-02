'use client';

import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceCard from '@/components/ui/ServiceCard';
import services from '@/data/services.json';

export default function ServicesPage() {
  const { language, translations } = useLanguage();
  const t = translations[language as keyof typeof translations];

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-primary-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-600 dark:text-primary-400">
              {t.services.pageTitle}
            </h1>
            <p className="text-xl mb-8">
              {t.services.pageDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard 
                key={service.id}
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

      

      {/* CTA Section */}
      <section className="py-20 bg-primary-600 text-white">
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
            <a href="/appointment" className="btn-white">
              {t.cta.button}
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
