import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Header from "./Components/Common/Header";
import Hero from "./Pages/Hero/hero";
import Solutions from "./Pages/Hero/solutions";
import Products from "./Pages/Hero/products";
import WhyChooseUs from "./Pages/Hero/chooseus";
import Certifications from "./Pages/Hero/certifications";
import Foter from './Components/Common/Foter';

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Solutions />
      <Products />
      <WhyChooseUs />
      <Certifications />
      <Foter />
    </>
  );
}

