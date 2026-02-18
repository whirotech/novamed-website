import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Users, Globe, Award, HeartPulse } from 'lucide-react';
import { scrollRevealVariants, staggerContainerVariants } from '../../hooks/useScrollReveal';

const features = [
  {
    icon: ShieldCheck,
    title: "Accredited Excellence",
    desc: "JCI accredited facility maintaining the highest international standards of safety and quality."
  },
  {
    icon: Zap,
    title: "Advanced Technology",
    desc: "Equipped with the latest diagnostic and surgical systems including Da Vinci Robotics and 3T MRI."
  },
  {
    icon: Users,
    title: "Expert Specialists",
    desc: "Our team consists of internationally trained professors and board-certified medical experts."
  },
  {
    icon: Globe,
    title: "International Care",
    desc: "Dedicated international patient department providing translation and concierge services."
  },
  {
    icon: Award,
    title: "Award Winning",
    desc: "Recognized as Turkey's leading private hospital for patient satisfaction and innovation."
  },
  {
    icon: HeartPulse,
    title: "Holistic Approach",
    desc: "Treating the person, not just the symptoms, with integrated care plans and emotional support."
  }
];

export default function WhyChooseUs() {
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
            The NovaMed Advantage
          </motion.span>
          <motion.h2 
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6"
          >
            Why Patients Choose Us
          </motion.h2>
          <motion.p 
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-navy/60 leading-relaxed"
          >
            We combine medical expertise with cutting-edge technology and a deep commitment to patient care to provide the best possible outcomes for every individual.
          </motion.p>
        </div>

        <motion.div 
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={scrollRevealVariants}
              className="bg-white p-8 rounded-3xl shadow-card hover:shadow-hover transition-all duration-500 group"
            >
              <div className="w-14 h-14 bg-teal/10 text-teal rounded-2xl flex items-center justify-center mb-6 group-hover:bg-teal group-hover:text-white transition-colors duration-500">
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-navy mb-4">{feature.title}</h3>
              <p className="text-navy/60 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
