import React from 'react';

const Courses = () => {
  const courses = [
    {
      title: 'Ethical Hacking Fundamentals',
      level: 'Beginner',
      duration: '8 Weeks',
      description: 'Learn the basics of ethical hacking, including reconnaissance, scanning, enumeration, and vulnerability assessment.',
      topics: ['Network Scanning', 'Web Application Testing', 'Password Cracking', 'Social Engineering'],
    },
    {
      title: 'Advanced Penetration Testing',
      level: 'Advanced',
      duration: '12 Weeks',
      description: 'Master advanced penetration testing techniques, exploit development, and post-exploitation strategies.',
      topics: ['Exploit Development', 'Privilege Escalation', 'Lateral Movement', 'Red Team Operations'],
    },
    {
      title: 'Web Application Security',
      level: 'Intermediate',
      duration: '10 Weeks',
      description: 'Deep dive into web application vulnerabilities, OWASP Top 10, and secure coding practices.',
      topics: ['SQL Injection', 'XSS & CSRF', 'Authentication Bypass', 'API Security'],
    },
    {
      title: 'Network Security & Defense',
      level: 'Intermediate',
      duration: '10 Weeks',
      description: 'Learn to design, implement, and maintain secure network architectures and defense mechanisms.',
      topics: ['Firewall Configuration', 'IDS/IPS', 'Network Monitoring', 'Incident Response'],
    },
    {
      title: 'Malware Analysis & Reverse Engineering',
      level: 'Advanced',
      duration: '12 Weeks',
      description: 'Analyze malicious software, understand malware behavior, and develop reverse engineering skills.',
      topics: ['Static Analysis', 'Dynamic Analysis', 'Debuggers & Disassemblers', 'Behavioral Analysis'],
    },
    {
      title: 'Cloud Security',
      level: 'Intermediate',
      duration: '8 Weeks',
      description: 'Secure cloud infrastructure, understand cloud-specific threats, and implement cloud security best practices.',
      topics: ['AWS Security', 'Azure Security', 'Container Security', 'Cloud Compliance'],
    },
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner':
        return 'bg-neon-green/20 text-neon-green border-neon-green/30';
      case 'Intermediate':
        return 'bg-neon-blue/20 text-neon-blue border-neon-blue/30';
      case 'Advanced':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <section id="courses" className="py-20 bg-cyber-darker/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
              Training Programs
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-green mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive cybersecurity courses designed to take you from beginner to expert.
            </p>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {courses.map((course, index) => (
              <div
                key={index}
                className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-blue/30 rounded-lg p-6 card-hover flex flex-col"
              >
                {/* Course Header */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getLevelColor(course.level)}`}>
                      {course.level}
                    </span>
                    <span className="text-sm text-gray-400">{course.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold text-neon-blue mb-2">{course.title}</h3>
                  <p className="text-gray-300 text-sm">{course.description}</p>
                </div>

                {/* Topics */}
                <div className="mt-auto">
                  <h4 className="text-sm font-bold text-neon-green mb-2">Key Topics:</h4>
                  <div className="flex flex-wrap gap-2">
                    {course.topics.map((topic, topicIndex) => (
                      <span
                        key={topicIndex}
                        className="px-2 py-1 bg-cyber-darker/50 border border-neon-green/20 rounded text-xs text-gray-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Enroll Button */}
                <button className="mt-6 w-full bg-neon-blue/10 border border-neon-blue text-neon-blue py-2 rounded-lg font-bold hover:bg-neon-blue hover:text-cyber-dark transition-all duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="bg-cyber-dark/50 backdrop-blur-sm border border-neon-green/30 rounded-lg p-8 card-hover">
            <h3 className="text-2xl font-bold text-neon-green mb-4 text-center">What You'll Get</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">🎓</div>
                <h4 className="text-lg font-bold text-neon-blue mb-2">Certification</h4>
                <p className="text-gray-400 text-sm">Industry-recognized certificates upon completion</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">💻</div>
                <h4 className="text-lg font-bold text-neon-green mb-2">Lab Access</h4>
                <p className="text-gray-400 text-sm">24/7 access to our advanced lab environment</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-3">👥</div>
                <h4 className="text-lg font-bold text-neon-blue mb-2">Mentorship</h4>
                <p className="text-gray-400 text-sm">Direct support from expert instructors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Courses;
