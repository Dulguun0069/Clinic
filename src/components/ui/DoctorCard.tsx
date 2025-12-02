'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface DoctorCardProps {
  name: string;
  title: string;
  specialization: string;
  description: string;
  image: string;
}

const DoctorCard = ({ name, title, specialization, description, image }: DoctorCardProps) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mx-2 min-w-[280px] md:min-w-[320px]"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col items-center">
        <div className="relative w-32 h-37 mb-4 rounded-full overflow-hidden">
          <Image
            src={image || '/images/doctors/default-doctor.jpg'}
            alt={name}
            fill
            className="object-cover"
            sizes="128px"
          />
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">{name}</h3>
        <p className="text-purple-500 font-medium">{title}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{specialization}</p>
        <p className="text-center text-gray-600 dark:text-gray-300">{description}</p>
      </div>
    </motion.div>
  );
};

export default DoctorCard;