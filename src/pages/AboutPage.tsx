import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Code, Zap, Shield, Heart, Mail, Github, Twitter, Linkedin } from 'lucide-react';

const AboutPage: React.FC = () => {
  const features = [
    {
      icon: Users,
      title: 'User-Centric Design',
      description: 'Built with the user experience in mind, featuring intuitive interfaces and seamless interactions.',
    },
    {
      icon: Code,
      title: 'Modern Technology Stack',
      description: 'Powered by React, TypeScript, and Tailwind CSS for optimal performance and maintainability.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized for speed with efficient data handling and smooth animations.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Built with best practices for security and data protection.',
    },
  ];

  const technologies = [
    { name: 'React', description: 'Modern UI framework' },
    { name: 'TypeScript', description: 'Type-safe development' },
    { name: 'Tailwind CSS', description: 'Utility-first styling' },
    { name: 'React Router', description: 'Client-side routing' },
    { name: 'Lucide Icons', description: 'Beautiful icon library' },
    { name: 'Vite', description: 'Fast build tool' },
  ];

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 opacity-90"></div>
      <div className="relative py-8">
        <div className="container mx-auto px-4 max-w-6xl space-y-16">
          {/* Hero Section */}
          <section className="text-center space-y-6 py-12">
            <h1 className="text-5xl font-bold text-white mb-4">About EmployeeHub</h1>
            <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
              A modern, beautiful, and comprehensive employee management system designed to streamline workforce operations with exceptional user experience.
            </p>
            <div className="flex justify-center mt-8">
              <div className="px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-full">
                <span className="text-white font-semibold">Empowering Teams Worldwide</span>
              </div>
            </div>
          </section>

          {/* Mission Section */}
          <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl p-8">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
              <p className="text-lg text-white/90 leading-relaxed max-w-3xl mx-auto">
                To provide organizations with a powerful yet intuitive employee management platform that enhances productivity,
                fosters collaboration, and delivers exceptional user experiences through thoughtful design and cutting-edge technology.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">50K+</div>
                  <div className="text-white/80">Employees Managed</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">99.9%</div>
                  <div className="text-white/80">Uptime</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">4.9★</div>
                  <div className="text-white/80">User Rating</div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Key Features</h2>
              <p className="text-lg text-white/80">What makes EmployeeHub exceptional</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 space-y-4 hover:bg-white/20 transition-all duration-300 hover:transform hover:-translate-y-1"
                >
                  <div className="p-3 bg-white/20 rounded-lg w-fit">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Technology Stack */}
          <section className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Technology Stack</h2>
              <p className="text-lg text-white/80">Built with modern, proven technologies</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {technologies.map((tech, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">
                      {tech.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{tech.name}</h4>
                      <p className="text-sm text-white/80">{tech.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Design Philosophy */}
          <section className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
            <div className="max-w-4xl mx-auto space-y-8">
              <h2 className="text-4xl font-bold text-white text-center mb-8">Design Philosophy</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-white">Beautiful & Intuitive</h3>
                  <p className="text-white/80 leading-relaxed">
                    Every interaction is carefully crafted to be visually appealing and intuitively understandable.
                    We believe that great design should be both beautiful and functional.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-white">Performance First</h3>
                  <p className="text-white/80 leading-relaxed">
                    Speed and responsiveness are at the core of our design decisions.
                    Fast load times and smooth animations create a delightful user experience.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-white">Accessible to All</h3>
                  <p className="text-white/80 leading-relaxed">
                    Built with accessibility in mind, ensuring that everyone can use our platform effectively,
                    regardless of their abilities or devices.
                  </p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-white">Scalable Architecture</h3>
                  <p className="text-white/80 leading-relaxed">
                    Designed to grow with your organization, from small teams to large enterprises,
                    maintaining performance and reliability at any scale.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center space-y-8 py-12">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Experience EmployeeHub?</h2>
            <p className="text-lg text-white/90 max-w-3xl mx-auto">
              Join thousands of organizations that have transformed their employee management with our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mt-8">
              <Link
                to="/employees"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-xl hover:bg-white/30 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span>Get Started</span>
              </Link>
              <Link
                to="/"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-200"
              >
                <span>Back to Home</span>
              </Link>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-white/20 py-8">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-2">
                <Heart className="w-5 h-5 text-red-400" />
                <span className="text-white/80">Made with passion by the EmployeeHub team</span>
              </div>
              <div className="flex items-center justify-center space-x-6">
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <div className="text-sm text-white/60">
                © 2024 EmployeeHub. All rights reserved.
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
