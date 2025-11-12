import React from 'react';

const Lab = () => {
  const projects = [
    {
      title: 'Vulnerability Scanner',
      description: 'Advanced automated vulnerability detection and assessment tool for web applications and networks.',
      tech: ['Python', 'Nmap', 'OWASP'],
      status: 'Active',
    },
    {
      title: 'Threat Intelligence Platform',
      description: 'Real-time threat intelligence aggregation and analysis system for proactive security monitoring.',
      tech: ['Machine Learning', 'API Integration', 'Data Analytics'],
      status: 'Active',
    },
    {
      title: 'Exploit Development Framework',
      description: 'Comprehensive framework for security researchers to develop and test exploits in controlled environments.',
      tech: ['C/C++', 'Assembly', 'Reverse Engineering'],
      status: 'Research',
    },
    {
      title: 'Secure Code Analyzer',
      description: 'Static and dynamic code analysis tool to identify security vulnerabilities in source code.',
      tech: ['AST Analysis', 'Pattern Recognition', 'Multi-language'],
      status: 'Active',
    },
  ];

  const tools = [
    'Custom Penetration Testing Suite',
    'Network Traffic Analyzer',
    'Malware Analysis Sandbox',
    'Cryptographic Tools Library',
    'Social Engineering Toolkit',
    'IoT Security Testing Platform',
  ];

  return (
    <section id="lab" className="py-20 bg-cyber-dark/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text-green">
              0xmkfih3r-Lab
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-green to-neon-blue mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Advanced security research, innovative tools, and cutting-edge projects pushing the boundaries of cybersecurity.
            </p>
          </div>

          {/* Lab Description */}
          <div className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-8 mb-12 card-hover">
            <h3 className="text-2xl font-bold text-neon-blue mb-4">Research & Development</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-4">
              0xmkfih3r-Lab is our dedicated research facility where we develop innovative security tools, conduct vulnerability research, and explore emerging threats in the cybersecurity landscape. Our team of expert researchers and students collaborate on projects that contribute to the global security community.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              From developing custom exploitation frameworks to creating automated security testing tools, our lab is at the forefront of cybersecurity innovation. We believe in open research and regularly publish our findings to help strengthen the security posture of organizations worldwide.
            </p>
          </div>

          {/* Active Projects */}
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-neon-green mb-8 text-center">Active Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-6 card-hover"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-xl font-bold text-neon-blue">{project.title}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      project.status === 'Active' 
                        ? 'bg-neon-green/20 text-neon-green' 
                        : 'bg-neon-blue/20 text-neon-blue'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-cyber-dark/50 border border-neon-green/30 rounded text-sm text-neon-green"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Resources */}
          <div className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-8 card-hover">
            <h3 className="text-2xl font-bold text-neon-blue mb-6">Tools & Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 bg-cyber-dark/50 p-4 rounded-lg border border-neon-blue/20 hover:border-neon-green/50 transition-all duration-300"
                >
                  <div className="text-neon-green text-xl">▸</div>
                  <span className="text-gray-300">{tool}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <p className="text-gray-300 mb-6 text-lg">
              Interested in collaborating or contributing to our research?
            </p>
            <a
              href="#contact"
              className="btn-glow-green bg-transparent border-2 border-neon-green text-neon-green px-8 py-4 rounded-lg font-bold text-lg hover:bg-neon-green/10 transition-all duration-300 inline-block"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lab;
