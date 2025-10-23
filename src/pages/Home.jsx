import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import NetworkAnimation from '../components/NetworkAnimation'
import { motion } from 'framer-motion'

const Home = () => {
  const [currentWord, setCurrentWord] = useState(0)
  const words = ['Technology', 'Business', 'Success']

  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  }

  const slideLeftVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  }

  const slideRightVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  }

  const scaleVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length)
    }, 2000) // Change word every 2 seconds

    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: '🚀',
      title: 'Innovation First',
      description: 'We leverage cutting-edge technology to deliver innovative solutions that drive your business forward.'
    },
    {
      icon: '💡',
      title: 'Creative Solutions',
      description: 'Our team combines creativity with technical expertise to solve complex business challenges.'
    },
    {
      icon: '⚡',
      title: 'Fast Delivery',
      description: 'We pride ourselves on delivering high-quality results within agreed timelines.'
    },
    {
      icon: '🎯',
      title: 'Goal Oriented',
      description: 'Every project is aligned with your business objectives to ensure maximum impact.'
    }
  ]

  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '24/7', label: 'Support Available' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-black text-gray-900 overflow-hidden min-h-screen flex items-center">
        {/* Network Animation Background */}
        <div className="absolute inset-0 overflow-hidden">
          <NetworkAnimation />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="text-center lg:text-left space-y-6 lg:space-y-8">
              <div className="space-y-4">
                <div className="inline-block">
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                    Digital Innovation
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="block text-white">Bridging the Gap Between</span>
                  <span className="block text-red-600 mt-2 transition-all duration-500 ease-in-out animate-pulse">
                    {words[currentWord]}
                  </span>
                </h1>
              </div>
              
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Transforming ideas into digital reality with innovative solutions that drive business growth and success in the modern world.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center lg:justify-start pt-4">
                <Link
                  to="/services"
                  className="group relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg overflow-hidden hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                >
                  <span className="relative z-10">Explore Services</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                <Link
                  to="/portfolio"
                  className="group relative border-2 border-cyan-400 text-cyan-400 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-cyan-400 hover:text-black transition-all duration-300"
                >
                  <span className="relative z-10">View Portfolio</span>
                </Link>
              </div>
            </div>
            
            <div className="relative mt-8 lg:mt-0">
              <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
                {/* Enhanced Beautiful Card Design */}
                <div className="relative">
                  {/* Main Card with Enhanced Gradient */}
                  <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-purple-700 rounded-3xl p-8 shadow-2xl text-white relative overflow-hidden group hover:shadow-3xl transition-all duration-500">
                    {/* Enhanced Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-4 right-4 w-20 h-20 bg-white rounded-full animate-pulse"></div>
                      <div className="absolute bottom-4 left-4 w-16 h-16 bg-white rounded-full animate-pulse animation-delay-1000"></div>
                      <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-white/50 rounded-full animate-pulse animation-delay-2000"></div>
                    </div>
                    
                    {/* Glowing Border Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Content */}
                    <div className="relative z-10 text-center">
                      <div className="text-5xl mb-4 animate-pulse hover:scale-110 transition-transform duration-300 cursor-pointer">💻</div>
                      <div className="text-2xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300">5+ Years</div>
                      <div className="text-lg text-blue-100 group-hover:text-white transition-colors duration-300">of Excellence</div>
                    </div>
                  </div>
                  
                  {/* Enhanced Yellow Accent Card */}
                  <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl p-6 shadow-xl transform rotate-6 hover:rotate-3 hover:scale-105 transition-all duration-300 group">
                    <div className="text-center">
                      <div className="text-3xl mb-2 animate-pulse group-hover:scale-110 transition-transform duration-300">🎯</div>
                      <div className="text-black font-bold text-sm">Mission Driven</div>
                    </div>
                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-yellow-300/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                  </div>
                  
                  {/* Small Accent Cards - Positioned ON the main card */}
                  <div className="absolute top-4 right-4 bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-3 shadow-lg transform rotate-12 hover:rotate-6 hover:scale-110 transition-all duration-300 group">
                    <div className="text-white text-xl animate-pulse group-hover:scale-125 transition-transform duration-300">🚀</div>
                    <div className="absolute inset-0 bg-red-400/30 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                  </div>
                  
                  <div className="absolute bottom-4 right-4 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-lg p-3 shadow-lg hover:scale-110 transition-all duration-300 group">
                    <div className="text-white text-lg animate-pulse group-hover:scale-125 transition-transform duration-300">⚡</div>
                    <div className="absolute inset-0 bg-cyan-300/30 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 60 720 60C300 60 0 0 0 0L0 120Z" fill="rgb(255, 255, 255)"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Why Choose <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">MashGen</span>?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine expertise, innovation, and dedication to deliver exceptional results that exceed expectations and drive real business growth.
            </p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {features.map((feature, index) => (
              <motion.div 
                key={index} 
                className="group relative bg-white p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-xl border border-gray-200 hover:border-cyan-300 transition-all duration-300"
                variants={index % 2 === 0 ? slideLeftVariants : slideRightVariants}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <div className="relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transition-transform duration-300 group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 group-hover:text-cyan-600 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                    {feature.description}
                  </p>
                </div>
                
                {/* Subtle accent line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent"></div>
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-yellow-400 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-400 rounded-full filter blur-3xl opacity-20"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Our Achievements
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Our Track Record</h2>
            <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Numbers that speak for our commitment to excellence and client satisfaction
            </p>
          </div>
          
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="group text-center p-4 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
                variants={scaleVariants}
                whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              >
                <div className="text-3xl sm:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text mb-2 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base lg:text-lg text-blue-100 font-medium group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-white to-gray-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full filter blur-xl"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500 rounded-full filter blur-xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                What We Do
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
              Our Core <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">Services</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From web development to digital marketing, we offer comprehensive solutions designed to accelerate your business growth.
            </p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={slideLeftVariants}>
              <Link to="/services" className="group cursor-pointer block">
              <div className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 p-6 sm:p-8 rounded-3xl text-white h-64 sm:h-72 flex flex-col justify-between transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-500 shadow-xl group-hover:shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">🌐</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Web Development</h3>
                  <p className="text-sm sm:text-base text-blue-100 leading-relaxed">Modern, responsive websites built with cutting-edge technologies and best practices.</p>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full filter blur-xl"></div>
              </div>
              </Link>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Link to="/services" className="group cursor-pointer block">
              <div className="relative bg-gradient-to-br from-green-500 via-teal-500 to-blue-500 p-6 sm:p-8 rounded-3xl text-white h-64 sm:h-72 flex flex-col justify-between transform group-hover:scale-105 group-hover:-rotate-1 transition-all duration-500 shadow-xl group-hover:shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">📱</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Mobile Apps</h3>
                  <p className="text-sm sm:text-base text-green-100 leading-relaxed">Native and cross-platform mobile applications for iOS and Android platforms.</p>
                </div>
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-white/10 rounded-full filter blur-xl"></div>
              </div>
              </Link>
            </motion.div>
            
            <motion.div variants={slideRightVariants} className="md:col-span-2 lg:col-span-1">
              <Link to="/services" className="group cursor-pointer block">
              <div className="relative bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 p-6 sm:p-8 rounded-3xl text-white h-64 sm:h-72 flex flex-col justify-between transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-500 shadow-xl group-hover:shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">📊</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Digital Marketing</h3>
                  <p className="text-sm sm:text-base text-orange-100 leading-relaxed">Comprehensive digital marketing strategies to grow your online presence and reach.</p>
                </div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full filter blur-xl"></div>
              </div>
              </Link>
            </motion.div>
          </motion.div>
          
          <div className="text-center">
            <Link
              to="/services"
              className="group relative inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              <span className="relative z-10">View All Services</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Let's Work Together
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 sm:mb-8 leading-tight">
              Ready to Start Your 
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
                Next Project?
              </span>
            </h2>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how we can help transform your business with our innovative solutions, expert team, and proven track record of success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <Link
                to="/contact"
                className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg overflow-hidden transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Get In Touch
                  <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </Link>
              
              <Link
                to="/portfolio"
                className="group relative border-2 border-white/30 backdrop-blur-sm text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg hover:bg-white/10 transform hover:scale-105 transition-all duration-300 shadow-xl w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center justify-center">
                  View Our Work
                  <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-white/20">
              <p className="text-sm sm:text-base text-gray-400 mb-4">Trusted by 50+ companies worldwide</p>
              <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 opacity-60">
                <div className="text-2xl sm:text-3xl">🏢</div>
                <div className="text-2xl sm:text-3xl">🚀</div>
                <div className="text-2xl sm:text-3xl">💼</div>
                <div className="text-2xl sm:text-3xl">🌟</div>
                <div className="text-2xl sm:text-3xl">⚡</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
