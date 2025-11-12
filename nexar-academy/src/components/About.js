import React from 'react';

const About = () => {
  const features = [
    {
      title: 'Ethical Hacking',
      description: 'Learn penetration testing, vulnerability assessment, and ethical hacking techniques from industry experts.',
    },
    {
      title: 'Cybersecurity Defense',
      description: 'Master defensive security strategies, incident response, and security architecture design.',
    },
    {
      title: 'Digital Forensics',
      description: 'Investigate cyber crimes, analyze digital evidence, and understand forensic methodologies.',
    },
    {
      title: 'Hands-On Labs',
      description: 'Practice in real-world scenarios with our advanced lab environment and cutting-edge tools.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-cyber-darker/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
              About Nexar Academy
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-green mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Empowering the next generation of cybersecurity professionals through cutting-edge education and research.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-8 mb-12 card-hover">
            <h3 className="text-2xl font-bold text-neon-green mb-4">Our Mission</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              At Nexar Academy, we are dedicated to teaching ethical hacking, cybersecurity, and digital defense to individuals who want to make a difference in the digital world. Our comprehensive programs combine theoretical knowledge with practical, hands-on experience to prepare students for real-world challenges in cybersecurity.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mt-4">
              Through our research lab, 0xmkfih3r-Lab, we push the boundaries of security research, developing innovative tools and methodologies that contribute to the global cybersecurity community.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-6 card-hover"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-neon-blue to-neon-green rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🛡️</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-neon-blue mb-2">{feature.title}</h4>
                    <p className="text-gray-300">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Values */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="text-4xl mb-3">💡</div>
              <h4 className="text-xl font-bold text-neon-blue mb-2">Innovation</h4>
              <p className="text-gray-400">Pushing boundaries with cutting-edge research and techniques</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-3">🎯</div>
              <h4 className="text-xl font-bold text-neon-green mb-2">Excellence</h4>
              <p className="text-gray-400">Delivering world-class education and training programs</p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="text-xl font-bold text-neon-blue mb-2">Community</h4>
              <p className="text-gray-400">Building a network of ethical hackers and security professionals</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
