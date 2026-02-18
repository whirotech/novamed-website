import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { doctors } from '../../data/doctors';
import DoctorCard from '../shared/DoctorCard';
import { scrollRevealVariants, staggerContainerVariants } from '../../hooks/useScrollReveal';

export default function DoctorsPreview() {
  return (
    <section className="py-24 bg-neutral-light">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block"
          >
            Meet Our Experts
          </motion.span>
          <motion.h2 
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6"
          >
            World-Renowned Medical Specialists
          </motion.h2>
          <motion.p 
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-navy/60 leading-relaxed"
          >
            Our team consists of internationally trained professors and board-certified medical experts dedicated to your health.
          </motion.p>
        </div>

        <motion.div 
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </motion.div>

        <div className="text-center">
          <Link to="/doctors" className="btn-navy inline-flex items-center">
            View All Specialists <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
