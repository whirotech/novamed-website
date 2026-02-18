import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Calendar, User, Phone, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppointmentFormData } from '../../types';
import { departments } from '../../data/departments';

const appointmentSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required'),
  department: z.string().min(1, 'Please select a department'),
  doctorPreference: z.string().optional(),
  date: z.string().min(1, 'Please select a date'),
  message: z.string().optional(),
  kvkkConsent: z.boolean().refine(val => val === true, 'You must accept the KVKK consent'),
});

export default function AppointmentForm() {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
  });

  const onSubmit = async (data: AppointmentFormData) => {
    console.log('Form Data:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-10 rounded-3xl shadow-hover text-center"
      >
        <div className="w-20 h-20 bg-teal/10 text-teal rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h3 className="text-3xl font-serif font-bold text-navy mb-4">Appointment Requested!</h3>
        <p className="text-navy/60 mb-8">
          Thank you for choosing NovaMed. Our patient coordination team will contact you within 2 hours to confirm your appointment details.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="btn-primary"
        >
          Book Another Appointment
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 md:p-10 rounded-3xl shadow-hover border border-neutral/50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* First Name */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-1">First Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-teal" size={18} />
            <input 
              {...register('firstName')}
              type="text"
              placeholder="John"
              className="w-full pl-12 pr-4 py-3 bg-neutral-light border-none rounded-xl focus:ring-2 focus:ring-teal outline-none transition-all"
            />
          </div>
          {errors.firstName && <p className="text-crimson text-xs mt-1">{errors.firstName.message}</p>}
        </div>

        {/* Last Name */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-1">Last Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-teal" size={18} />
            <input 
              {...register('lastName')}
              type="text"
              placeholder="Doe"
              className="w-full pl-12 pr-4 py-3 bg-neutral-light border-none rounded-xl focus:ring-2 focus:ring-teal outline-none transition-all"
            />
          </div>
          {errors.lastName && <p className="text-crimson text-xs mt-1">{errors.lastName.message}</p>}
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-1">Phone Number</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-teal" size={18} />
            <input 
              {...register('phone')}
              type="tel"
              placeholder="+90 5xx xxx xx xx"
              className="w-full pl-12 pr-4 py-3 bg-neutral-light border-none rounded-xl focus:ring-2 focus:ring-teal outline-none transition-all"
            />
          </div>
          {errors.phone && <p className="text-crimson text-xs mt-1">{errors.phone.message}</p>}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-teal" size={18} />
            <input 
              {...register('email')}
              type="email"
              placeholder="john@example.com"
              className="w-full pl-12 pr-4 py-3 bg-neutral-light border-none rounded-xl focus:ring-2 focus:ring-teal outline-none transition-all"
            />
          </div>
          {errors.email && <p className="text-crimson text-xs mt-1">{errors.email.message}</p>}
        </div>

        {/* Department */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-1">Department</label>
          <select 
            {...register('department')}
            className="w-full px-4 py-3 bg-neutral-light border-none rounded-xl focus:ring-2 focus:ring-teal outline-none transition-all appearance-none"
          >
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.slug}>{dept.name}</option>
            ))}
          </select>
          {errors.department && <p className="text-crimson text-xs mt-1">{errors.department.message}</p>}
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-1">Preferred Date</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-teal" size={18} />
            <input 
              {...register('date')}
              type="date"
              className="w-full pl-12 pr-4 py-3 bg-neutral-light border-none rounded-xl focus:ring-2 focus:ring-teal outline-none transition-all"
            />
          </div>
          {errors.date && <p className="text-crimson text-xs mt-1">{errors.date.message}</p>}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2 mb-6">
        <label className="text-xs font-bold text-navy/60 uppercase tracking-widest ml-1">Message (Optional)</label>
        <div className="relative">
          <MessageSquare className="absolute left-4 top-4 text-teal" size={18} />
          <textarea 
            {...register('message')}
            placeholder="Tell us about your symptoms or requirements..."
            rows={4}
            className="w-full pl-12 pr-4 py-3 bg-neutral-light border-none rounded-xl focus:ring-2 focus:ring-teal outline-none transition-all resize-none"
          />
        </div>
      </div>

      {/* Consent */}
      <div className="mb-8">
        <label className="flex items-start cursor-pointer group">
          <div className="relative flex items-center mt-1">
            <input 
              {...register('kvkkConsent')}
              type="checkbox"
              className="peer sr-only"
            />
            <div className="w-5 h-5 border-2 border-neutral rounded bg-white peer-checked:bg-teal peer-checked:border-teal transition-all" />
            <CheckCircle2 className="absolute text-white opacity-0 peer-checked:opacity-100 transition-opacity" size={14} />
          </div>
          <span className="ml-3 text-sm text-navy/60 leading-relaxed group-hover:text-navy transition-colors">
            I consent to the processing of my personal data in accordance with the KVKK (Personal Data Protection Law) and NovaMed's privacy policy.
          </span>
        </label>
        {errors.kvkkConsent && <p className="text-crimson text-xs mt-1">{errors.kvkkConsent.message}</p>}
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="btn-primary w-full py-4 text-lg flex items-center justify-center"
      >
        {isSubmitting ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          'Confirm Appointment Request'
        )}
      </button>
    </form>
  );
}
