import React from 'react';
import MatrixRain from './components/MatrixRain';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Lab from './components/Lab';
import Courses from './components/Courses';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <MatrixRain />
      <Header />
      <main>
        <Hero />
        <About />
        <Lab />
        <Courses />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
