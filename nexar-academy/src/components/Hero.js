import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Learn. Build. Lead.';
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        setIsTypingComplete(true);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
            Nexar Academy
          </h1>
          
          {/* Subheading */}
          <div className="text-2xl md:text-4xl font-bold mb-8 text-neon-green glow-text-green h-16 flex items-center justify-center">
            <span className={!isTypingComplete ? 'border-r-2 border-neon-green pr-2' : ''}>
              {displayText}
            </span>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Master the art of ethical hacking and cybersecurity. Join the next generation of digital defenders at Nexar Academy and 0xmkfih3r-Lab.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#courses"
              className="btn-glow bg-neon-blue text-cyber-dark px-8 py-4 rounded-lg font-bold text-lg hover:bg-neon-blue/90 transition-all duration-300"
            >
              Explore Courses
            </a>
            <a
              href="#lab"
              className="btn-glow-green bg-transparent border-2 border-neon-green text-neon-green px-8 py-4 rounded-lg font-bold text-lg hover:bg-neon-green/10 transition-all duration-300"
            >
              Visit Lab
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-6 card-hover">
              <div className="text-3xl md:text-4xl font-bold text-neon-blue mb-2">500+</div>
              <div className="text-gray-400 text-sm">Students Trained</div>
            </div>
            <div className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-6 card-hover">
              <div className="text-3xl md:text-4xl font-bold text-neon-green mb-2">50+</div>
              <div className="text-gray-400 text-sm">Research Projects</div>
            </div>
            <div className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-6 card-hover">
              <div className="text-3xl md:text-4xl font-bold text-neon-blue mb-2">15+</div>
              <div className="text-gray-400 text-sm">Expert Instructors</div>
            </div>
            <div className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-6 card-hover">
              <div className="text-3xl md:text-4xl font-bold text-neon-green mb-2">100%</div>
              <div className="text-gray-400 text-sm">Hands-On Training</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
