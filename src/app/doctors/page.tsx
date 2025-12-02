'use client';

import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DoctorCard from '@/components/ui/DoctorCard';
import doctors from '@/data/doctors.json';

export default function DoctorsPage() {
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
              {t.doctors.pageTitle}
            </h1>
            <p className="text-xl mb-8">
              {t.doctors.pageDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <DoctorCard 
                key={index}
                name={doctor.name}
                title={doctor.title}
                specialization={doctor.specialization}
                description={doctor.description}
                image={doctor.image}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

     

      <Footer />
    </main>
  );
}