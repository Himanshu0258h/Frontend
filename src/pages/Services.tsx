import React from 'react';
import { Code, Smartphone, Cloud, Palette, Shield, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="h-12 w-12" />,
      title: "Custom Software Development",
      description: "Tailored software solutions built from scratch to meet your unique business requirements",
      features: ["Web Applications", "Desktop Software", "API Development", "System Integration"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android platforms",
      features: ["iOS Development", "Android Development", "React Native", "Flutter"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Cloud className="h-12 w-12" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for modern businesses",
      features: ["AWS/Azure/GCP", "DevOps", "Microservices", "Serverless"],
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <Palette className="h-12 w-12" />,
      title: "UI/UX Design",
      description: "Beautiful, intuitive user interfaces that provide exceptional user experiences",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <Shield className="h-12 w-12" />,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your digital assets and data",
      features: ["Security Audits", "Penetration Testing", "Compliance", "Monitoring"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: "Digital Transformation",
      description: "Complete digital transformation strategies to modernize your business processes",
      features: ["Strategy Planning", "Process Automation", "Legacy Modernization", "Analytics"],
      color: "from-yellow-500 to-orange-500"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Planning",
      description: "We analyze your requirements and create a comprehensive project roadmap"
    },
    {
      step: "02",
      title: "Design & Prototyping",
      description: "Our designers create beautiful, functional prototypes for your approval"
    },
    {
      step: "03",
      title: "Development",
      description: "Our expert developers bring your vision to life using cutting-edge technologies"
    },
    {
      step: "04",
      title: "Testing & Quality Assurance",
      description: "Rigorous testing ensures your solution meets the highest quality standards"
    },
    {
      step: "05",
      title: "Deployment & Launch",
      description: "We handle the deployment and ensure a smooth launch of your solution"
    },
    {
      step: "06",
      title: "Support & Maintenance",
      description: "Ongoing support and maintenance to keep your solution running perfectly"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Our <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              From concept to deployment, we offer comprehensive software development services 
              that drive innovation and business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {service.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Process</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <div
                key={index}
                className="relative p-6 bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="absolute -top-4 left-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <div className="pt-4">
                  <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technologies We Use</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We stay current with the latest technologies and frameworks
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              "React", "Node.js", "Python", "AWS", "Docker", "MongoDB",
              "TypeScript", "Next.js", "Vue.js", "PostgreSQL", "GraphQL", "Kubernetes"
            ].map((tech, index) => (
              <div
                key={index}
                className="group p-4 bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                <span className="text-white font-medium group-hover:text-blue-400 transition-colors duration-300">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Let's discuss how we can help bring your vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
            >
              Get Started
            </a>
            <a
              href="/portfolio"
              className="px-8 py-4 border-2 border-gray-600 text-white rounded-full hover:border-blue-400 transition-all duration-300 transform hover:scale-105"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;