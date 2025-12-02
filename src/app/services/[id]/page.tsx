'use client';

import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Image from 'next/image';
import Link from 'next/link';
import services from '@/data/services.json';

export default function ServiceDetailPage() {
  const params = useParams();
  const idParam = params?.id as string;
  const id = Number(idParam);
  const { language } = useLanguage();

  const service = useMemo(() => services.find((s: any) => s.id === id), [id]);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <Navbar />
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {service ? (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <div className="relative h-56">
                <Image src={service.image} alt={language === 'mn' ? service.title : service.titleEn} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              <div className="p-6">
                <h1 className="section-title mb-4">{language === 'mn' ? service.title : service.titleEn}</h1>
                <p className="section-subtitle mb-6">{language === 'mn' ? service.description : service.descriptionEn}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 bg-gray-50 dark:bg-gray-700/30">
                    <h3 className="text-lg font-semibold mb-2">What’s included</h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Consultation and assessment</li>
                      <li>Procedure planning and guidance</li>
                      <li>Post-treatment recommendations</li>
                    </ul>
                  </div>
                  <div className="rounded-xl border border-gray-200 dark:border-gray-700 p-5 bg-gray-50 dark:bg-gray-700/30">
                    <h3 className="text-lg font-semibold mb-2">Recommended next steps</h3>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                      <li>Book an appointment</li>
                      <li>Bring previous X-ray if available</li>
                      <li>Follow provided care instructions</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex gap-3">
                  <Link href="/appointment" className="btn-primary">Book Appointment</Link>
                  <Link href="/services" className="btn-outline">Back to Services</Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <h1 className="section-title mb-3">Service not found</h1>
              <Link href="/services" className="btn-outline">Back to Services</Link>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

