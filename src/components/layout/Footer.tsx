'use client';

import Link from 'next/link';
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';

const Footer = () => {
  const { language, translations } = useLanguage();
  const t = translations[language as keyof typeof translations].footer;
  
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-purple-600 mb-4">Duks Clinic</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {language === 'mn' ? 
                'Таны шүдний эрүүл мэндийн төлөө үйлчилж байна.' : 
                'Serving your dental health needs.'}
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/dulguunu99/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-500 hover:text-purple-700"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/dulguunu99/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-500 hover:text-purple-700"
              >
                <FaInstagram size={20} />
              </a>
              <a
                href="https://x.com/konsuni_0609"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-500 hover:text-purple-700"
              >
                <FaTwitter size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              {language === 'mn' ? 'Холбоо барих' : 'Contact Us'}
            </h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-purple-500 mt-1 mr-2" />
                <span className="text-gray-600 dark:text-gray-300">
                  {language === 'mn' ? 
                    'Улаанбаатар, Сүхбаатар дүүрэг, 1-р хороо' : 
                    'Ulaanbaatar, Sukhbaatar district, 1st khoroo'}
                </span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-purple-500 mr-2" />
                <span className="text-gray-600 dark:text-gray-300">+976 9911-2233</span>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-purple-500 mr-2" />
                <span className="text-gray-600 dark:text-gray-300">info@duksclinic.mn</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              {language === 'mn' ? 'Цагийн хуваарь' : 'Working Hours'}
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex justify-between">
                <span>{language === 'mn' ? 'Даваа - Баасан' : 'Monday - Friday'}</span>
                <span>9:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>{language === 'mn' ? 'Бямба' : 'Saturday'}</span>
                <span>10:00 - 16:00</span>
              </li>
              <li className="flex justify-between">
                <span>{language === 'mn' ? 'Ням' : 'Sunday'}</span>
                <span>{language === 'mn' ? 'Амарна' : 'Closed'}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            &copy; {new Date().getFullYear()} Duks Clinic. {t.rights}
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-purple-500">
              {t.privacy}
            </Link>
            <Link href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-purple-500">
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;