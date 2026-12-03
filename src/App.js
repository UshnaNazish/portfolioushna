import React, { useState, useEffect, Component } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Background3D from './components/Background3D';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Cards from './components/card.tsx';

class WebGLErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}


const AppContainer = styled.div`
  position: relative;
  min-height: 100vh;
  overflow-x: hidden;
`;

const MainContent = styled(motion.main)`
  position: relative;
  z-index: 1;
`;

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init('7eVYMIT2jnCvsNxtf'); // Replace with your EmailJS public key
    
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleSectionChange = (section) => {
    setCurrentSection(section);
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <>
    <AppContainer>
      <WebGLErrorBoundary>
        <Background3D currentSection={currentSection} />
      </WebGLErrorBoundary>
      <Header onSectionChange={handleSectionChange} />
      <MainContent>
        <Hero onSectionChange={handleSectionChange} />
        <About onSectionChange={handleSectionChange} />
        <Experience />
        <Skills onSectionChange={handleSectionChange} />
      </MainContent>
      <CustomCursor />
    </AppContainer>
      <Cards />
      <Contact onSectionChange={handleSectionChange} />
       </>

  );
}

export default App;
