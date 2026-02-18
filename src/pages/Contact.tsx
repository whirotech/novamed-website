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
                      <p className="text-sm text-navy/60">0800 266 8263</p>
                      <p className="text-sm text-navy/60">+90 212 444 86 63</p>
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
                    <div className="w-10 h-10 bg-teal/10 text-teal rounded-full flex items-center justify-center mr-4 shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-navy mb-1">Location</h4>
                      <p className="text-sm text-navy/60">Büyükdere Cad. No. 185</p>
                      <p className="text-sm text-navy/60">Astoria Tower B, Şişli</p>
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

      {/* Map Section */}
      <section className="h-[500px] w-full bg-neutral-light relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="text-teal mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-serif font-bold text-navy mb-2">Find Us in Istanbul</h3>
            <p className="text-navy/60 max-w-md mx-auto">
              We are located in the Astoria Towers, right in the heart of Istanbul's financial district, easily accessible by metro and road.
            </p>
            <div className="mt-8 bg-white p-2 rounded-2xl shadow-lg inline-block overflow-hidden">
              <img 
                src="https://picsum.photos/seed/istanbul-map/800/400" 
                alt="Map Placeholder" 
                className="rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
