import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const socialLinks = [
    { name: 'GitHub', icon: '💻', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Discord', icon: '💬', url: '#' },
  ];

  const contactInfo = [
    { label: 'Email', value: 'info@nexaracademy.com', icon: '📧' },
    { label: 'Location', value: 'Cyber Security Hub, Tech District', icon: '📍' },
    { label: 'Phone', value: '+1 (555) 123-4567', icon: '📞' },
  ];

  return (
    <section id="contact" className="py-20 bg-cyber-darker/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-green mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Have questions? Want to enroll? We're here to help you start your cybersecurity journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-8 card-hover">
              <h3 className="text-2xl font-bold text-neon-blue mb-6">Send Us a Message</h3>
              
              {submitted ? (
                <div className="bg-neon-green/20 border border-neon-green rounded-lg p-6 text-center">
                  <div className="text-4xl mb-3">✓</div>
                  <p className="text-neon-green font-bold text-lg">Message Sent Successfully!</p>
                  <p className="text-gray-300 text-sm mt-2">We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-300 mb-2 text-sm font-semibold">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-cyber-darker border border-neon-blue/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 mb-2 text-sm font-semibold">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-cyber-darker border border-neon-blue/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 mb-2 text-sm font-semibold">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-cyber-darker border border-neon-blue/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 mb-2 text-sm font-semibold">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full bg-cyber-darker border border-neon-blue/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors resize-none"
                      placeholder="Tell us more..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full btn-glow bg-neon-blue text-cyber-dark px-6 py-3 rounded-lg font-bold hover:bg-neon-blue/90 transition-all duration-300"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info & Social */}
            <div className="space-y-6">
              {/* Contact Information */}
              <div className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-8 card-hover">
                <h3 className="text-2xl font-bold text-neon-green mb-6">Contact Information</h3>
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="text-2xl">{info.icon}</div>
                      <div>
                        <p className="text-gray-400 text-sm">{info.label}</p>
                        <p className="text-white font-semibold">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-8 card-hover">
                <h3 className="text-2xl font-bold text-neon-blue mb-6">Follow Us</h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="flex items-center space-x-3 bg-cyber-darker/50 p-4 rounded-lg border border-neon-green/20 hover:border-neon-green hover:bg-neon-green/10 transition-all duration-300"
                    >
                      <span className="text-2xl">{social.icon}</span>
                      <span className="text-gray-300 font-semibold">{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-8 card-hover">
                <h3 className="text-2xl font-bold text-neon-green mb-4">Office Hours</h3>
                <div className="space-y-2 text-gray-300">
                  <p><span className="text-neon-blue font-semibold">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
                  <p><span className="text-neon-blue font-semibold">Saturday:</span> 10:00 AM - 4:00 PM</p>
                  <p><span className="text-neon-blue font-semibold">Sunday:</span> Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
