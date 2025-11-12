import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Lab', href: '#lab' },
    { name: 'Courses', href: '#courses' },
    { name: 'Team', href: '#team' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-cyber-darker border-t border-neon-blue/30 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-neon-blue to-neon-green rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-cyber-dark">N</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neon-blue">Nexar Academy</h3>
                  <p className="text-xs text-neon-green">0xmkfih3r-Lab</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering the next generation of cybersecurity professionals through cutting-edge education and research.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold text-neon-green mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-neon-blue transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-lg font-bold text-neon-green mb-4">Stay Updated</h4>
              <p className="text-gray-400 text-sm mb-4">
                Subscribe to our newsletter for the latest courses, research, and cybersecurity insights.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-cyber-dark border border-neon-blue/30 rounded-l-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-neon-blue"
                />
                <button className="bg-neon-blue text-cyber-dark px-4 py-2 rounded-r-lg font-bold text-sm hover:bg-neon-blue/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-neon-blue/20 pt-8">
            {/* Copyright */}
            <div className="text-center">
              <p className="text-gray-400 text-sm">
                © {currentYear} Nexar Academy | 0xmkfih3r-Lab – All Rights Reserved.
              </p>
              <div className="mt-2 flex justify-center space-x-4 text-xs text-gray-500">
                <a href="#" className="hover:text-neon-blue transition-colors">Privacy Policy</a>
                <span>•</span>
                <a href="#" className="hover:text-neon-blue transition-colors">Terms of Service</a>
                <span>•</span>
                <a href="#" className="hover:text-neon-blue transition-colors">Code of Conduct</a>
              </div>
            </div>
          </div>

          {/* Back to Top */}
          <div className="text-center mt-6">
            <a
              href="#home"
              className="inline-block text-neon-green hover:text-neon-blue transition-colors duration-300"
            >
              <svg
                className="w-8 h-8 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 10l7-7m0 0l7 7m-7-7v18"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
