import React from 'react';
import PageHero from '../components/shared/PageHero';
import DeptCard from '../components/shared/DeptCard';
import { departments } from '../data/departments';
import { motion } from 'framer-motion';
import { staggerContainerVariants, scrollRevealVariants } from '../hooks/useScrollReveal';

export default function Departments() {
  return (
    <>
      <PageHero 
        title="Medical Departments" 
        subtitle="Comprehensive healthcare across all major medical specialties with state-of-the-art diagnostic and treatment facilities."
        image="https://picsum.photos/seed/departments-hero/1920/600"
      />
      
      <section className="py-24 bg-neutral-light">
        <div className="container-custom">
          <motion.div 
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {departments.map((dept) => (
              <DeptCard key={dept.id} dept={dept} />
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold text-navy mb-6">Interdisciplinary Care</h2>
              <p className="text-navy/60 leading-relaxed mb-6">
                At NovaMed, we believe that complex medical conditions require a collaborative approach. Our departments don't work in isolation; instead, we form multidisciplinary teams of specialists who meet regularly to discuss patient cases and develop integrated treatment plans.
              </p>
              <ul className="space-y-4">
                {[
                  "Weekly Multidisciplinary Tumor Boards",
                  "Integrated Cardiac Care Pathways",
                  "Collaborative Neuro-Rehabilitation Programs",
                  "Family-Centered Pediatric Care Teams"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center text-navy font-semibold">
                    <div className="w-2 h-2 bg-teal rounded-full mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden shadow-hover"
            >
              <img 
                src="https://picsum.photos/seed/hospital-team-meeting/800/600" 
                alt="Medical Team Meeting" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
