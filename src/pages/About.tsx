import React from 'react';
import PageHero from '../components/shared/PageHero';
import StatCounter from '../components/shared/StatCounter';
import { motion } from 'framer-motion';
import { scrollRevealVariants, staggerContainerVariants } from '../hooks/useScrollReveal';
import { Target, Eye, Heart, Award, Users, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <>
      <PageHero 
        title="About NovaMed" 
        subtitle="A legacy of medical excellence, innovation, and compassionate care in the heart of Istanbul."
        image="https://picsum.photos/seed/about-hero/1920/600"
      />

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div 
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-neutral-light p-12 rounded-3xl relative overflow-hidden"
            >
              <Target className="text-teal/10 absolute -top-10 -right-10" size={200} />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-teal text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                  <Target size={32} />
                </div>
                <h3 className="text-3xl font-serif font-bold text-navy mb-6">Our Mission</h3>
                <p className="text-navy/60 leading-relaxed text-lg">
                  To provide accessible, world-class healthcare services by combining advanced medical technology with a human-centered approach, ensuring every patient receives the highest standard of care and compassion.
                </p>
              </div>
            </motion.div>

            <motion.div 
              variants={scrollRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="bg-navy text-white p-12 rounded-3xl relative overflow-hidden"
            >
              <Eye className="text-white/5 absolute -top-10 -right-10" size={200} />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white text-navy rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                  <Eye size={32} />
                </div>
                <h3 className="text-3xl font-serif font-bold mb-6">Our Vision</h3>
                <p className="text-neutral-light/70 leading-relaxed text-lg">
                  To be the leading international healthcare destination in the region, recognized for clinical excellence, medical innovation, and an unwavering commitment to improving human life through science and empathy.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-neutral-light border-y">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            <StatCounter end={25} label="Years Experience" />
            <StatCounter end={150} suffix="+" label="Expert Doctors" />
            <StatCounter end={50} suffix="k+" label="Annual Patients" />
            <StatCounter end={99} suffix="%" label="Success Rate" />
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block">Our Journey</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy">A Legacy of Innovation</h2>
          </div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-neutral hidden lg:block" />

            <div className="space-y-20">
              {[
                { year: '1998', title: 'Foundation', desc: 'NovaMed was founded as a boutique cardiology clinic in Istanbul by Prof. Dr. Mehmet Kaya.' },
                { year: '2005', title: 'Expansion', desc: 'Relocated to our current state-of-the-art facility in Şişli, expanding to 12 major medical departments.' },
                { year: '2012', title: 'JCI Accreditation', desc: 'Received our first Joint Commission International accreditation, marking our entry into global healthcare standards.' },
                { year: '2018', title: 'Robotic Surgery', desc: 'Launched Turkey’s first private robotic surgery program with the Da Vinci Surgical System.' },
                { year: '2023', title: 'Global Recognition', desc: 'Ranked among the Top 10 International Hospitals in the region for patient satisfaction and clinical outcomes.' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-0 ${idx % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
                >
                  <div className="lg:w-1/2 flex justify-center lg:justify-end lg:pr-12">
                    <div className={`text-right ${idx % 2 === 0 ? 'lg:text-right' : 'lg:text-left lg:pl-12 lg:pr-0'}`}>
                      <span className="text-4xl font-serif font-bold text-teal mb-2 block">{item.year}</span>
                      <h4 className="text-2xl font-serif font-bold text-navy mb-4">{item.title}</h4>
                      <p className="text-navy/60 max-w-sm ml-auto mr-auto lg:ml-0 lg:mr-0">{item.desc}</p>
                    </div>
                  </div>
                  
                  {/* Dot */}
                  <div className="relative z-10 w-10 h-10 bg-white border-4 border-teal rounded-full hidden lg:block shadow-md" />

                  <div className="lg:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-neutral-light">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block">Our Core Values</span>
            <h2 className="text-4xl font-serif font-bold text-navy">What We Stand For</h2>
          </div>

          <motion.div 
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: Heart, title: 'Compassion', desc: 'We treat every patient with the same care and empathy we would show our own family members.' },
              { icon: ShieldCheck, title: 'Integrity', desc: 'We maintain the highest ethical standards and transparency in all our medical and business practices.' },
              { icon: Award, title: 'Excellence', desc: 'We strive for perfection in everything we do, from routine check-ups to complex surgical procedures.' }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                variants={scrollRevealVariants}
                className="bg-white p-10 rounded-3xl shadow-card text-center group hover:bg-navy transition-colors duration-500"
              >
                <div className="w-16 h-16 bg-teal/10 text-teal rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:bg-teal group-hover:text-white transition-colors duration-500">
                  <value.icon size={32} />
                </div>
                <h4 className="text-2xl font-serif font-bold text-navy mb-4 group-hover:text-white transition-colors">{value.title}</h4>
                <p className="text-navy/60 group-hover:text-neutral-light/70 transition-colors leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
