import React from 'react';
import PageHero from '../components/shared/PageHero';
import AppointmentForm from '../components/shared/AppointmentForm';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Globe, MessageSquare } from 'lucide-react';
import { scrollRevealVariants } from '../hooks/useScrollReveal';

export default function Contact() {
  return (
    <>
      <PageHero 
        title="Contact Us" 
        subtitle="We are here to help. Reach out to us for appointments, inquiries, or international patient support."
        image="https://picsum.photos/seed/contact-hero/1920/600"
      />

      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-12">
              <div>
                <motion.span 
                  variants={scrollRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block"
                >
                  Get In Touch
                </motion.span>
                <motion.h2 
                  variants={scrollRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="text-4xl font-serif font-bold text-navy mb-6"
                >
                  We're Always Ready <br />to <span className="text-teal">Help You.</span>
                </motion.h2>
                <motion.p 
                  variants={scrollRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="text-navy/60 leading-relaxed"
                >
                  Whether you're a local resident or an international patient, our dedicated team is committed to providing you with a seamless experience.
                </motion.p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-teal/10 text-teal rounded-full flex items-center justify-center mr-4 shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-navy mb-1">Phone</h4>
                      <p className="text-sm text-navy/60">+1 682-462-3774</p>
                      <p className="text-sm text-navy/60">+1 682-462-3774</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-teal/10 text-teal rounded-full flex items-center justify-center mr-4 shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-navy mb-1">Email</h4>
                      <p className="text-sm text-navy/60">info@novamed-istanbul.online</p>
                      <p className="text-sm text-navy/60">intl@novamed-istanbul.online</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-teal/10 text-teal rounded-full flex items-center justify-center mr-4 shrink-0 mt-0.5">
                      <MapPin size={20} />
                    </div>
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-serif font-bold text-navy mb-0.5 text-base">Istanbul HQ & Hospital</h4>
                        <p className="text-xs text-navy/60">Büyükdere Cad. No. 185, Astoria Tower B, Şişli, Istanbul</p>
                      </div>
                      <div className="pt-2 border-t border-navy/5">
                        <h4 className="font-serif font-bold text-navy mb-0.5 text-xs uppercase tracking-wider text-teal">Oslo Office</h4>
                        <p className="text-xs text-navy/60">Dronning Eufemias gate 10–12, 0191 Oslo, Norway</p>
                      </div>
                      <div className="pt-2 border-t border-navy/5">
                        <h4 className="font-serif font-bold text-navy mb-0.5 text-xs uppercase tracking-wider text-teal">London Office</h4>
                        <p className="text-xs text-navy/60">64 Wood Street, Barbican, London EC2V 7QR, United Kingdom</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-teal/10 text-teal rounded-full flex items-center justify-center mr-4 shrink-0">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-navy mb-1">Hours</h4>
                      <p className="text-sm text-navy/60">Mon–Fri: 08:00–20:00</p>
                      <p className="text-sm text-navy/60">Sat: 09:00–17:00</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-navy text-white p-8 rounded-3xl relative overflow-hidden">
                <Globe className="absolute -bottom-10 -right-10 text-white/5" size={180} />
                <div className="relative z-10">
                  <h4 className="text-xl font-serif font-bold mb-4">International Patients</h4>
                  <p className="text-sm text-neutral-light/70 mb-6 leading-relaxed">
                    Traveling from abroad? Our international patient department provides airport transfers, hotel coordination, and multi-lingual translation services.
                  </p>
                  <button className="btn-primary w-full">Learn More</button>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7">
              <div className="bg-neutral-light p-4 rounded-[32px]">
                <AppointmentForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Locations Section */}
      <section className="py-20 bg-neutral-light border-t border-navy/5">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <MapPin className="text-teal mx-auto mb-4" size={40} />
            <h3 className="text-3xl font-serif font-bold text-navy mb-3">Our Global Locations</h3>
            <p className="text-navy/60">
              Visit us at our primary hospital in Istanbul or connect with our international representative offices in Oslo and London.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Istanbul HQ */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-navy/5 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal/10 text-teal rounded-xl flex items-center justify-center mb-6">
                <MapPin size={24} />
              </div>
              <span className="text-xs font-bold text-teal uppercase tracking-widest block mb-1">Main Hospital & HQ</span>
              <h4 className="text-xl font-serif font-bold text-navy mb-3">Istanbul, Türkiye</h4>
              <p className="text-sm text-navy/70 leading-relaxed mb-4">
                Büyükdere Caddesi No. 185, Astoria Tower B, Floor 14, 34394 Şişli / Istanbul, Türkiye
              </p>
              <div className="text-xs text-navy/50 pt-3 border-t border-navy/5">
                Full Clinical & Surgical Services
              </div>
            </div>

            {/* Oslo Office */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-navy/5 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal/10 text-teal rounded-xl flex items-center justify-center mb-6">
                <Globe size={24} />
              </div>
              <span className="text-xs font-bold text-teal uppercase tracking-widest block mb-1">Representative Office</span>
              <h4 className="text-xl font-serif font-bold text-navy mb-3">Oslo, Norway</h4>
              <p className="text-sm text-navy/70 leading-relaxed mb-4">
                Dronning Eufemias gate 10–12, 0191 Oslo, Norway
              </p>
              <div className="text-xs text-navy/50 pt-3 border-t border-navy/5">
                Nordic Patient Consultation & Support
              </div>
            </div>

            {/* London Office */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-navy/5 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-teal/10 text-teal rounded-xl flex items-center justify-center mb-6">
                <Globe size={24} />
              </div>
              <span className="text-xs font-bold text-teal uppercase tracking-widest block mb-1">Representative Office</span>
              <h4 className="text-xl font-serif font-bold text-navy mb-3">London, United Kingdom</h4>
              <p className="text-sm text-navy/70 leading-relaxed mb-4">
                64 Wood Street, Barbican, London EC2V 7QR, United Kingdom
              </p>
              <div className="text-xs text-navy/50 pt-3 border-t border-navy/5">
                UK & Western Europe Desk
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
