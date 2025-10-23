import NetworkAnimation from '../components/NetworkAnimation'
import AnimatedSection from '../components/AnimatedSection'
import { motion } from 'framer-motion'

const About = () => {
  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: '👩‍💼',
      description: 'Visionary leader with 10+ years of experience in digital transformation and business strategy.'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: '👨‍💻',
      description: 'Technology expert specializing in full-stack development and cloud architecture.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Creative Director',
      image: '👩‍🎨',
      description: 'Award-winning designer with expertise in UX/UI design and brand development.'
    },
    {
      name: 'David Thompson',
      role: 'Lead Developer',
      image: '👨‍💻',
      description: 'Senior developer with expertise in React, Node.js, and modern web technologies.'
    }
  ]

  const values = [
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering solutions that exceed expectations and drive real business results.'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'We believe in the power of collaboration, working closely with our clients to understand their unique needs and goals.'
    },
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'We stay at the forefront of technology, constantly exploring new tools and methodologies to deliver cutting-edge solutions.'
    },
    {
      icon: '💡',
      title: 'Creativity',
      description: 'We approach every challenge with creativity and fresh thinking, finding unique solutions to complex problems.'
    }
  ]

  const milestones = [
    { year: '2019', title: 'Company Founded', description: 'MashGen was established with a vision to transform digital experiences.' },
    { year: '2020', title: 'First Major Client', description: 'Successfully delivered our first enterprise-level project.' },
    { year: '2021', title: 'Team Expansion', description: 'Grew our team to 15+ talented professionals.' },
    { year: '2022', title: 'Award Recognition', description: 'Received "Best Digital Agency" award from Tech Innovation Awards.' },
    { year: '2023', title: '100+ Projects', description: 'Milestone achievement of completing over 100 successful projects.' },
    { year: '2024', title: 'Global Expansion', description: 'Expanded operations to serve clients across multiple continents.' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <NetworkAnimation />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
              Our Story
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">MashGen</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are a passionate team of innovators, creators, and problem-solvers dedicated to transforming businesses through cutting-edge digital solutions.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2019, MashGen emerged from a simple yet powerful vision: to bridge the gap between innovative technology and real business needs. What started as a small team of passionate developers has grown into a full-service digital agency.
                </p>
                <p>
                  Our journey has been marked by continuous learning, adaptation, and growth. We've had the privilege of working with startups, small businesses, and enterprise clients, each project teaching us something new and helping us refine our approach.
                </p>
                <p>
                  Today, we're proud to be a trusted partner for businesses looking to leverage technology for growth, efficiency, and competitive advantage. Our commitment to excellence and innovation continues to drive everything we do.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 text-white text-center transform rotate-3 shadow-2xl">
                <div className="text-6xl mb-4">🏢</div>
                <h3 className="text-2xl font-bold mb-2">5+ Years</h3>
                <p className="text-blue-100">of Excellence</p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-yellow-400 rounded-3xl p-6 text-gray-900 text-center transform -rotate-6 shadow-xl">
                <div className="text-4xl mb-2">🎯</div>
                <p className="font-semibold">Mission Driven</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Our Foundation
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These values guide every decision we make and every project we undertake.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <AnimatedSection 
                key={index} 
                animation={index % 2 === 0 ? 'slideLeft' : 'slideRight'} 
                delay={index * 0.1}
                className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-xl border border-gray-200 hover:border-cyan-300 transition-all duration-300"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-cyan-600 transition-colors duration-300">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-b-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-teal-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Our People
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The talented individuals who make MashGen's success possible.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <AnimatedSection
                key={index}
                animation="slideUp"
                delay={index * 0.15}
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl border border-gray-200 hover:border-cyan-300 transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-black via-gray-800 to-cyan-900 p-8 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="text-6xl mb-4">{member.image}</div>
                    <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-cyan-200">{member.role}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
        {/* Static Background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500 rounded-full opacity-5 blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full opacity-5 blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fadeIn" className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Our History
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">Journey</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Key milestones that have shaped our growth and success over the years.
            </p>
          </AnimatedSection>
          
          <div className="relative">
            {/* Vertical Timeline Line - Enhanced */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500 to-transparent opacity-30"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500"></div>
            </div>
            
            <div className="space-y-12 md:space-y-24">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Content Card */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'} mb-8 md:mb-0`}>
                    <div className="group relative bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm border border-cyan-500/30 p-8 rounded-2xl shadow-2xl hover:shadow-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 overflow-hidden">
                      {/* Glow Effect on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Year Badge */}
                      <div className={`inline-block mb-4 ${index % 2 === 0 ? 'md:float-right' : 'md:float-left'}`}>
                        <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-lg px-4 py-2 rounded-full shadow-lg">
                          {milestone.year}
                        </span>
                      </div>
                      
                      <div className="relative z-10 clear-both">
                        <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors duration-300">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                          {milestone.description}
                        </p>
                      </div>
                      
                      {/* Decorative Corner */}
                      <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0' : 'left-0'} w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-bl-full`}></div>
                    </div>
                  </div>
                  
                  {/* Timeline Dot - Enhanced */}
                  <div className="relative z-10 hidden md:flex items-center justify-center w-2/12">
                    <div className="relative">
                      {/* Outer Ring */}
                      <div className="absolute inset-0 w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-20 blur-md"></div>
                      {/* Main Dot */}
                      <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full border-4 border-black shadow-2xl flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Empty Space */}
                  <div className="hidden md:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 via-blue-600 to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black/20 to-transparent"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="text-center lg:text-left">
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-yellow-400 to-red-500 text-transparent bg-clip-text text-sm font-semibold tracking-wide uppercase">
                  Our Purpose
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-cyan-100 leading-relaxed">
                To empower businesses of all sizes with innovative digital solutions that drive growth, enhance efficiency, and create meaningful connections with their customers. We believe technology should be accessible, intuitive, and transformative.
              </p>
            </div>
            <div className="text-center lg:text-left">
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-yellow-400 to-red-500 text-transparent bg-clip-text text-sm font-semibold tracking-wide uppercase">
                  Our Future
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-xl text-cyan-100 leading-relaxed">
                To be the leading digital transformation partner that businesses trust to navigate the ever-evolving technological landscape. We envision a future where every business can harness the full potential of digital innovation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
