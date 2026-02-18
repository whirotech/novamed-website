import React from 'react';
import PageHero from '../components/shared/PageHero';
import { servicePackages, faqs } from '../data/services';
import { motion } from 'framer-motion';
import { Check, Plus, Minus, ArrowRight } from 'lucide-react';
import { staggerContainerVariants, scrollRevealVariants } from '../hooks/useScrollReveal';

export default function Services() {
  const [openFaq, setOpenFaq] = React.useState<number | null>(1);

  return (
    <>
      <PageHero 
        title="Medical Services" 
        subtitle="Explore our comprehensive range of medical packages, diagnostic services, and patient-centered programs."
        image="https://picsum.photos/seed/services-hero/1920/600"
      />

      {/* Pricing Packages */}
      <section className="py-24 bg-neutral-light">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block">Check-up Packages</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-6">Preventative Health Screening</h2>
            <p className="text-navy/60 leading-relaxed">
              Early detection is the key to successful treatment. Choose from our curated health screening packages designed for different life stages and health needs.
            </p>
          </div>

          <motion.div 
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {servicePackages.map((pkg) => (
              <motion.div 
                key={pkg.id}
                variants={scrollRevealVariants}
                className={`bg-white p-10 rounded-3xl shadow-card relative overflow-hidden flex flex-col ${
                  pkg.highlighted ? 'ring-2 ring-teal scale-105 z-10' : ''
                }`}
              >
                {pkg.highlighted && (
                  <div className="absolute top-0 right-0 bg-teal text-white px-6 py-1 rounded-bl-2xl text-[10px] font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-2xl font-serif font-bold text-navy mb-2">{pkg.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-serif font-bold text-teal">${pkg.priceUSD}</span>
                    <span className="text-navy/40 text-sm font-semibold">/ session</span>
                  </div>
                  <p className="text-navy/40 text-xs mt-1">Approx. {pkg.priceTRY.toLocaleString()} TRY</p>
                </div>

                <ul className="space-y-4 mb-10 flex-grow">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-navy/70">
                      <Check className="text-teal mr-3 shrink-0" size={18} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-xl font-bold transition-all ${
                  pkg.highlighted 
                    ? 'bg-teal text-white shadow-lg hover:bg-teal-dark' 
                    : 'bg-neutral-light text-navy hover:bg-neutral'
                }`}>
                  Book This Package
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <span className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block">Support Center</span>
              <h2 className="text-4xl font-serif font-bold text-navy mb-8">Frequently Asked Questions</h2>
              <p className="text-navy/60 leading-relaxed mb-10">
                Find answers to common questions about our hospital, services, and international patient procedures. If you can't find what you're looking for, feel free to contact us.
              </p>
              <div className="bg-neutral-light p-8 rounded-3xl border border-neutral">
                <h4 className="text-xl font-serif font-bold text-navy mb-4">Still have questions?</h4>
                <p className="text-sm text-navy/60 mb-6">Our patient support team is available 24/7 to assist you with any inquiries.</p>
                <button className="btn-navy w-full flex items-center justify-center">
                  Contact Support <ArrowRight size={18} className="ml-2" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div 
                  key={faq.id}
                  className={`border rounded-2xl transition-all duration-300 ${
                    openFaq === faq.id ? 'border-teal bg-teal/5 shadow-sm' : 'border-neutral bg-white'
                  }`}
                >
                  <button 
                    onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left"
                  >
                    <span className={`font-serif font-bold text-lg ${openFaq === faq.id ? 'text-teal' : 'text-navy'}`}>
                      {faq.question}
                    </span>
                    {openFaq === faq.id ? (
                      <Minus className="text-teal" size={20} />
                    ) : (
                      <Plus className="text-navy/40" size={20} />
                    )}
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === faq.id ? 'auto' : 0, opacity: openFaq === faq.id ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-navy/60 leading-relaxed text-sm">
                      {faq.answer}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
