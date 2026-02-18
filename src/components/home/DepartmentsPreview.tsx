import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { departments } from '../../data/departments';
import DeptCard from '../shared/DeptCard';
import { scrollRevealVariants, staggerContainerVariants } from '../../hooks/useScrollReveal';

export default function DepartmentsPreview() {
  const previewDepts = departments.slice(0, 4);

  return (
    <section className="py-24 bg-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block"
            >
              Our Specialties
            </motion.span>
            <motion.h2 
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold text-navy"
            >
              World-Class Medical Departments
            </motion.h2>
          </div>
          <motion.div
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link to="/departments" className="btn-outline flex items-center">
              View All Departments <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>
        </div>

        <motion.div 
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {previewDepts.map((dept) => (
            <DeptCard key={dept.id} dept={dept} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
