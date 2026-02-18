import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Award, GraduationCap, Globe, Clock, X, ChevronRight } from 'lucide-react';
import { Doctor } from '../../types';

interface DoctorCardProps {
  doctor: Doctor;
  key?: React.Key;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ y: -10 }}
        className="bg-white rounded-card shadow-card overflow-hidden group cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="relative h-80 overflow-hidden">
          <img 
            src={doctor.photo} 
            alt={doctor.imageAlt} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/medical-placeholder/400/500';
            }}
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center shadow-sm">
            <Star className="text-yellow-400 fill-current mr-1" size={14} />
            <span className="text-xs font-bold text-navy">{doctor.rating}</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
            <span className="text-white text-sm font-semibold flex items-center">
              View Profile <ChevronRight size={16} className="ml-1" />
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-serif font-bold text-navy mb-1 group-hover:text-teal transition-colors">
            {doctor.name}
          </h3>
          <p className="text-teal font-semibold text-sm mb-4">{doctor.title}</p>
          <div className="flex flex-wrap gap-2">
            {doctor.specialties.slice(0, 2).map((s, idx) => (
              <span key={idx} className="bg-neutral-light text-navy/70 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
                {s}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-hover z-10"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 p-2 bg-neutral-light hover:bg-neutral text-navy rounded-full transition-colors z-20"
              >
                <X size={24} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Image & Quick Stats */}
                <div className="lg:col-span-5 bg-neutral-light p-8 md:p-12">
                  <div className="rounded-2xl overflow-hidden shadow-lg mb-8 aspect-[4/5]">
                    <img 
                      src={doctor.photo} 
                      alt={doctor.imageAlt} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/medical-placeholder/400/500';
                      }}
                    />
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                      <div className="flex items-center">
                        <Award className="text-teal mr-3" size={24} />
                        <span className="text-sm font-bold text-navy">Experience</span>
                      </div>
                      <span className="text-teal font-serif font-bold text-xl">{doctor.experience}+ Years</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                      <div className="flex items-center">
                        <Star className="text-teal mr-3" size={24} />
                        <span className="text-sm font-bold text-navy">Patient Rating</span>
                      </div>
                      <span className="text-teal font-serif font-bold text-xl">{doctor.rating}/5.0</span>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                      <div className="flex items-center">
                        <Globe className="text-teal mr-3" size={24} />
                        <span className="text-sm font-bold text-navy">Languages</span>
                      </div>
                      <div className="flex gap-2">
                        {doctor.languages.map(l => (
                          <span key={l} className="text-xs font-bold text-teal">{l}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Details */}
                <div className="lg:col-span-7 p-8 md:p-12">
                  <div className="mb-8">
                    <span className="bg-teal/10 text-teal px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">
                      {doctor.specialty}
                    </span>
                    <h2 className="text-4xl font-serif font-bold text-navy mb-2">{doctor.name}</h2>
                    <p className="text-xl text-navy/60 italic">{doctor.title}</p>
                  </div>

                  <div className="space-y-8">
                    <section>
                      <h4 className="text-lg font-serif font-bold text-navy mb-4 flex items-center">
                        <span className="w-8 h-1 bg-teal mr-3 rounded-full" />
                        Professional Biography
                      </h4>
                      <p className="text-navy/70 leading-relaxed">
                        {doctor.bio}
                      </p>
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <section>
                        <h4 className="text-lg font-serif font-bold text-navy mb-4 flex items-center">
                          <GraduationCap className="text-teal mr-3" size={20} />
                          Education
                        </h4>
                        <ul className="space-y-4">
                          {doctor.education.map((edu, idx) => (
                            <li key={idx} className="border-l-2 border-teal/20 pl-4">
                              <p className="text-sm font-bold text-navy">{edu.degree}</p>
                              <p className="text-xs text-navy/60">{edu.institution}</p>
                              <p className="text-[10px] font-bold text-teal mt-1">{edu.year}</p>
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section>
                        <h4 className="text-lg font-serif font-bold text-navy mb-4 flex items-center">
                          <Clock className="text-teal mr-3" size={20} />
                          Availability
                        </h4>
                        <ul className="space-y-2">
                          {doctor.availability.map((slot, idx) => (
                            <li key={idx} className="flex justify-between text-sm">
                              <span className="text-navy/60">{slot.day}</span>
                              <span className="font-bold text-navy">{slot.hours}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    </div>

                    <div className="pt-8 border-t flex flex-col sm:flex-row gap-4">
                      <button className="btn-primary flex-1">Book Appointment</button>
                      <button className="btn-outline flex-1">Download CV</button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
