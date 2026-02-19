import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AppointmentForm from '../shared/AppointmentForm';
import { scrollRevealVariants } from '../../hooks/useScrollReveal';

export default function AppointmentCTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-neutral-light -skew-x-12 translate-x-1/2 z-0 hidden lg:block" />
      
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.span 
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block"
            >
              Book Your Visit
            </motion.span>
            <motion.h2 
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif font-bold text-navy mb-8 leading-tight"
            >
              Ready to Start Your <span className="text-teal">Healing Journey?</span>
            </motion.h2>
            <motion.p 
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-xl text-navy/60 mb-10 leading-relaxed"
            >
              Our patient coordination team is ready to assist you with appointments, travel arrangements, and insurance verification.
            </motion.p>
            
            <div className="space-y-6">
              <motion.div 
                variants={scrollRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center p-6 bg-neutral-light rounded-2xl border border-neutral"
              >
                <div className="w-12 h-12 bg-teal text-white rounded-full flex items-center justify-center mr-6 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-1">Toll-Free Appointment Line</p>
                  <a href="tel:+16824623774" className="text-2xl font-serif font-bold text-navy hover:text-teal transition-colors">+1 682-462-3774</a>
                </div>
              </motion.div>

              <motion.div 
                variants={scrollRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex items-center p-6 bg-neutral-light rounded-2xl border border-neutral"
              >
                <div className="w-12 h-12 bg-navy text-white rounded-full flex items-center justify-center mr-6 shrink-0">
                  <Calendar size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-navy/40 uppercase tracking-widest mb-1">International Patients</p>
                  <a href="tel:+16824623774" className="text-2xl font-serif font-bold text-navy hover:text-teal transition-colors">+1 682-462-3774</a>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AppointmentForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
