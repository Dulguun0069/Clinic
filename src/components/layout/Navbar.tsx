'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { MdLanguage } from 'react-icons/md';
import { useLanguage } from '@/context/LanguageContext';

interface NavbarProps {
  translations: any;
  language: string;
  setLanguage: (lang: string) => void;
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { language, setLanguage, translations } = useLanguage();
  const t = translations[language as keyof typeof translations].nav;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'mn' ? 'en' : 'mn');
  };

  const navItems = [
    { name: t.home, hash: 'home' },
    { name: t.services, hash: 'services' },
    { name: t.doctors, hash: 'doctors' },
    // { name: t.contact, hash: 'contact' },
    // { name: t.gallery, path: '/gallery' },
    // { name: t.contact, path: '/contact' },
  ];


  const scrollToSection = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    const header = document.querySelector('nav') as HTMLElement | null;
    const headerHeight = header ? header.offsetHeight : 0;
    const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <span className="text-2xl font-bold text-purple-600">Duks Clinic</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">

          {navItems.map((item) => (
            pathname === '/' ? (
              <a
                key={item.hash}
                href={`#${item.hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.hash);
                }}
                className="text-sm font-medium transition-colors hover:text-purple-500 text-gray-700 dark:text-gray-200"
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.hash}
                href={item.hash === 'home' ? '/' : `/#${item.hash}`}
                className="text-sm font-medium transition-colors hover:text-purple-500 text-gray-700 dark:text-gray-200"
              >
                {item.name}
              </Link>
            )
          ))}
          <button
            onClick={toggleLanguage}
            className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-purple-500 transition-colors"
          >
            <MdLanguage className="mr-1" size={18} />
            {language === 'mn' ? 'EN' : 'МН'}
          </button>
          <Link
            href="/appointment"
            className="btn-primary"
          >
            {t.book}
          </Link>
        </div>

        {/* Mobile Navigation Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={toggleLanguage}
            className="mr-4 text-gray-700 dark:text-gray-200 hover:text-purple-500"
          >
            <MdLanguage size={24} />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 dark:text-gray-200 hover:text-purple-500"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-lg"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {navItems.map((item) => (
                pathname === '/' ? (
                  <a
                    key={item.hash}
                    href={`#${item.hash}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsOpen(false);
                      scrollToSection(item.hash);
                    }}
                    className="text-base font-medium transition-colors hover:text-purple-500 text-gray-700 dark:text-gray-200"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.hash}
                    href={item.hash === 'home' ? '/' : `/#${item.hash}`}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium transition-colors hover:text-purple-500 text-gray-700 dark:text-gray-200"
                  >
                    {item.name}
                  </Link>
                )
              ))}
              <Link
                href="/appointment"
                onClick={() => setIsOpen(false)}
                className="btn-primary text-center"
              >
                {t.book}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;