import React from 'react';

const Team = () => {
  const teamMembers = [
    {
      name: 'Dr. Alex Morgan',
      role: 'Founder & Lead Instructor',
      expertise: 'Penetration Testing, Exploit Development',
      bio: '15+ years in cybersecurity, former red team lead at Fortune 500 companies.',
      initials: 'AM',
    },
    {
      name: 'Sarah Chen',
      role: 'Senior Security Researcher',
      expertise: 'Malware Analysis, Reverse Engineering',
      bio: 'Published researcher with multiple CVEs discovered and responsible disclosures.',
      initials: 'SC',
    },
    {
      name: 'Marcus Johnson',
      role: 'Web Security Specialist',
      expertise: 'Web Application Security, OWASP',
      bio: 'Bug bounty hunter with $500K+ in rewards, OSWE certified.',
      initials: 'MJ',
    },
    {
      name: 'Elena Rodriguez',
      role: 'Network Security Expert',
      expertise: 'Network Defense, Incident Response',
      bio: 'Former SOC manager, specialized in threat hunting and forensics.',
      initials: 'ER',
    },
    {
      name: 'David Kim',
      role: 'Cloud Security Architect',
      expertise: 'Cloud Security, DevSecOps',
      bio: 'AWS & Azure certified, expert in securing cloud-native applications.',
      initials: 'DK',
    },
    {
      name: 'Priya Patel',
      role: 'Cryptography Specialist',
      expertise: 'Cryptography, Secure Communications',
      bio: 'PhD in Cryptography, contributor to open-source security projects.',
      initials: 'PP',
    },
  ];

  const colors = [
    'from-neon-blue to-neon-green',
    'from-neon-green to-neon-blue',
    'from-purple-500 to-neon-blue',
    'from-neon-blue to-purple-500',
    'from-neon-green to-purple-500',
    'from-purple-500 to-neon-green',
  ];

  return (
    <section id="team" className="py-20 bg-cyber-dark/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
              Meet Our Team
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-green mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Learn from industry experts with decades of combined experience in cybersecurity.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-6 card-hover text-center"
              >
                {/* Avatar */}
                <div className="mb-4 flex justify-center">
                  <div className={`w-24 h-24 bg-gradient-to-br ${colors[index]} rounded-full flex items-center justify-center`}>
                    <span className="text-3xl font-bold text-cyber-dark">{member.initials}</span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold text-neon-blue mb-1">{member.name}</h3>
                <p className="text-neon-green text-sm font-semibold mb-2">{member.role}</p>
                <p className="text-gray-400 text-sm mb-3 italic">{member.expertise}</p>
                <p className="text-gray-300 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>

          {/* Join Team CTA */}
          <div className="bg-cyber-darker/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-8 card-hover text-center">
            <h3 className="text-2xl font-bold text-neon-green mb-4">Join Our Team</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              We're always looking for passionate cybersecurity professionals to join our team of instructors and researchers. If you have expertise to share and a passion for teaching, we'd love to hear from you.
            </p>
            <a
              href="#contact"
              className="btn-glow-green bg-transparent border-2 border-neon-green text-neon-green px-8 py-3 rounded-lg font-bold hover:bg-neon-green/10 transition-all duration-300 inline-block"
            >
              Apply Now
            </a>
          </div>

          {/* Certifications */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-center text-neon-blue mb-8">Our Team's Certifications</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['OSCP', 'OSWE', 'OSCE', 'CEH', 'CISSP', 'GPEN', 'GWAPT', 'GCIH', 'AWS Security', 'Azure Security'].map((cert, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-cyber-dark/50 border border-neon-blue/30 rounded-lg text-neon-blue font-semibold hover:border-neon-green/50 hover:text-neon-green transition-all duration-300"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
