'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { FaTooth, FaXRay, FaChild } from 'react-icons/fa';
import { GiTooth, GiToothbrush } from 'react-icons/gi';
import { MdOutlineHealthAndSafety } from 'react-icons/md';
import { useLanguage } from '@/context/LanguageContext';

interface ServiceCardProps {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: string;
}

const ServiceCard = ({ id, title, description, image, icon }: ServiceCardProps) => {
  const { language, translations } = useLanguage();
  const t = translations[language as keyof typeof translations].services;
  
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BraceIcon':
        return <GiTooth size={32} />;
      case 'XRayIcon':
        return <FaXRay size={32} />;
      case 'ToothIcon':
        return <FaTooth size={32} />;
      case 'ImplantIcon':
        return <MdOutlineHealthAndSafety size={32} />;
      case 'WhiteningIcon':
        return <GiToothbrush size={32} />;
      case 'ChildIcon':
        return <FaChild size={32} />;
      default:
        return <FaTooth size={32} />;
    }
  };

  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <div className="text-purple-500 mb-3">
          {getIcon(icon)}
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-black">{title}</h3>
        <p className="text-gray-600 dark:text-black-300 mb-4">{description}</p>
        <Link href={id ? `/services/${id}` : '/services'} className="text-purple-500 font-medium hover:text-purple-700 transition-colors">
          {t.learn_more || 'Learn More'} &rarr;
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;