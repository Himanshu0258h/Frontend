import React, { useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Web Apps', 'Mobile Apps', 'E-commerce', 'SaaS'];

  const projects = [
    {
      id: 1,
      title: "EcoTrack Sustainability Platform",
      category: "Web Apps",
      description: "A comprehensive platform helping businesses track and reduce their carbon footprint with real-time analytics and reporting.",
      image: "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "Node.js", "MongoDB", "Chart.js"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "FinanceFlow Mobile App",
      category: "Mobile Apps",
      description: "Personal finance management app with AI-powered insights, budget tracking, and investment recommendations.",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React Native", "Firebase", "AI/ML", "Stripe"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "ArtisanMarket E-commerce",
      category: "E-commerce",
      description: "Handcrafted goods marketplace connecting artisans with customers worldwide, featuring advanced search and payment processing.",
      image: "https://images.pexels.com/photos/3184435/pexels-photo-3184435.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Next.js", "Stripe", "PostgreSQL", "AWS"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "TeamSync Collaboration Tool",
      category: "SaaS",
      description: "Enterprise collaboration platform with real-time messaging, project management, and video conferencing capabilities.",
      image: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Vue.js", "WebRTC", "Socket.io", "Docker"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 5,
      title: "HealthConnect Telemedicine",
      category: "Web Apps",
      description: "HIPAA-compliant telemedicine platform connecting patients with healthcare providers through secure video consultations.",
      image: "https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "WebRTC", "HIPAA", "AWS"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 6,
      title: "FoodieDelight Delivery App",
      category: "Mobile Apps",
      description: "Food delivery application with real-time tracking, multiple payment options, and restaurant management dashboard.",
      image: "https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Flutter", "Firebase", "Google Maps", "Payment Gateway"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 7,
      title: "SmartRetail POS System",
      category: "SaaS",
      description: "Cloud-based point-of-sale system with inventory management, analytics, and multi-location support for retail businesses.",
      image: "https://images.pexels.com/photos/3184421/pexels-photo-3184421.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Angular", "Node.js", "PostgreSQL", "Redis"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 8,
      title: "LuxuryWear Fashion Store",
      category: "E-commerce",
      description: "Premium fashion e-commerce platform with AR try-on features, personalized recommendations, and luxury shopping experience.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "AR.js", "Shopify", "AI Recommendations"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Our <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Explore our collection of successful projects that showcase our expertise 
              and commitment to delivering exceptional software solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Filter className="h-6 w-6 text-blue-400 mr-2" />
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.liveUrl}
                      className="p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors duration-300"
                    >
                      <ExternalLink className="h-4 w-4 text-white" />
                    </a>
                    <a
                      href={project.githubUrl}
                      className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors duration-300"
                    >
                      <Github className="h-4 w-4 text-white" />
                    </a>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                    <span className="px-2 py-1 text-xs bg-blue-600/20 text-blue-400 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-gray-700 text-gray-300 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "150+", label: "Happy Clients" },
              { number: "50+", label: "Team Members" },
              { number: "6+", label: "Years Experience" }
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Let's discuss your project and build something amazing together
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
            >
              Start Your Project
            </a>
            <a
              href="/services"
              className="px-8 py-4 border-2 border-gray-600 text-white rounded-full hover:border-blue-400 transition-all duration-300 transform hover:scale-105"
            >
              View Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;