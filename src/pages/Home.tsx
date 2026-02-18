import React from 'react';
import HeroSlider from '../components/home/HeroSlider';
import WhyChooseUs from '../components/home/WhyChooseUs';
import DepartmentsPreview from '../components/home/DepartmentsPreview';
import DoctorsPreview from '../components/home/DoctorsPreview';
import Testimonials from '../components/home/Testimonials';
import AppointmentCTA from '../components/home/AppointmentCTA';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <WhyChooseUs />
      <DepartmentsPreview />
      <DoctorsPreview />
      <Testimonials />
      <AppointmentCTA />
    </>
  );
}
