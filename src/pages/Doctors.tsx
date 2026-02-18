import React from 'react';
import PageHero from '../components/shared/PageHero';
import DoctorCard from '../components/shared/DoctorCard';
import { doctors } from '../data/doctors';
import { motion } from 'framer-motion';
import { staggerContainerVariants, scrollRevealVariants } from '../hooks/useScrollReveal';
import { Search, Filter } from 'lucide-react';

export default function Doctors() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filter, setFilter] = React.useState('all');

  const filteredDoctors = doctors.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || doc.specialtyTag === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <>
      <PageHero 
        title="Our Specialists" 
        subtitle="Meet our world-class team of internationally trained professors and board-certified medical experts."
        image="https://picsum.photos/seed/doctors-hero/1920/600"
      />

      <section className="py-12 bg-white border-b">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-navy/30" size={20} />
              <input 
                type="text"
                placeholder="Search by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-neutral-light border-none rounded-2xl focus:ring-2 focus:ring-teal outline-none transition-all"
              />
            </div>

            <div className="flex items-center gap-4 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
              <Filter className="text-teal shrink-0" size={20} />
              {['all', 'cardiology', 'oncology', 'neurology', 'orthopedics'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    filter === f 
                      ? 'bg-teal text-white shadow-md' 
                      : 'bg-neutral-light text-navy/60 hover:bg-neutral'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-24 bg-neutral-light">
        <div className="container-custom">
          {filteredDoctors.length > 0 ? (
            <motion.div 
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {filteredDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-navy/40 font-serif italic">No specialists found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-navy text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold mb-8">Academic Excellence & Research</h2>
            <p className="text-xl text-neutral-light/70 leading-relaxed mb-12">
              Our specialists are not just practitioners; they are researchers and educators. Many of our doctors hold professorships at leading medical universities and contribute regularly to international medical journals, ensuring our patients benefit from the very latest clinical breakthroughs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: 'Published Papers', value: '1,200+' },
                { label: 'Clinical Trials', value: '45+' },
                { label: 'Academic Awards', value: '85+' }
              ].map((stat, idx) => (
                <div key={idx} className="p-8 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-3xl font-serif font-bold text-teal mb-2">{stat.value}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-neutral-light/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
