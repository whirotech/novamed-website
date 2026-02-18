import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';
import { Department } from '../../types';

interface DeptCardProps {
  dept: Department;
  key?: React.Key;
}

export default function DeptCard({ dept }: DeptCardProps) {
  // Dynamically get the icon component
  const IconComponent = (LucideIcons as any)[dept.icon] || LucideIcons.Activity;

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-white rounded-card shadow-card overflow-hidden group border border-neutral/50"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={dept.image} 
          alt={dept.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/20 transition-colors duration-300" />
        <div className="absolute top-4 left-4 bg-white p-3 rounded-2xl shadow-lg text-teal group-hover:bg-teal group-hover:text-white transition-colors duration-300">
          <IconComponent size={24} />
        </div>
      </div>
      <div className="p-8">
        <span className="text-[10px] font-bold text-teal uppercase tracking-[0.2em] mb-2 block">
          {dept.category}
        </span>
        <h3 className="text-2xl font-serif font-bold text-navy mb-4 group-hover:text-teal transition-colors">
          {dept.name}
        </h3>
        <p className="text-navy/60 text-sm leading-relaxed mb-6 line-clamp-3">
          {dept.description}
        </p>
        <Link 
          to={`/departments`} 
          className="text-navy font-bold text-sm flex items-center group/link"
        >
          Explore Department 
          <LucideIcons.ArrowRight size={16} className="ml-2 group-hover/link:translate-x-2 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
