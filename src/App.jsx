import { useState } from 'react'
import './App.css'
import Nav from './components/Nav_bar/nav';
import Hero from './components/Hero_banner/hero';
import APropos from './components/A_propos/apropos';
import Projets from './components/Projets/projets';
import Contact from './components/Contact/contact';
import Reveal from './components/Apparition_scroll/reveal';
import Fond from './components/Fond/fond';

function App() {

  return (
      <div>
        <Fond />        
        <Nav />
        <Hero />
        <Reveal><Projets /></Reveal>
        <Reveal><APropos /></Reveal>
        <Reveal><Contact /></Reveal>
      </div>
  );
}

export default App;
