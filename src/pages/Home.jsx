import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import NetworkAnimation from '../components/NetworkAnimation'
import AutomationFlow from '../components/AutomationFlow'
import AutomationShowcase from '../components/AutomationShowcase'
import CapabilityMarquee from '../components/CapabilityMarquee'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const Home = () => {
  const [currentWord, setCurrentWord] = useState(0)
  const words = ['AI & ML', 'Automation', 'Intelligence']
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 })
  const heroRotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4])
  const heroRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4])
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-90, 90])
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-60, 60])

  const handleHeroPointerMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
  }

  const resetHeroPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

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
      icon: '🤖',
      title: 'AI-First Approach',
      description: 'We design and deploy production-grade AI/ML systems — from custom models to end-to-end automation pipelines.'
    },
    {
      icon: '⚙️',
      title: 'Business Automation',
      description: 'Call AI Agents, customer support, SEO, digital marketing, email campaigns, and workflows — automated to scale with your team.'
    },
    {
      icon: '🧠',
      title: 'Models & Datasets',
      description: 'We build, train, and fine-tune models, and deliver high-quality hands-on datasets for LLM and ML training.'
    },
    {
      icon: '📱',
      title: 'Web & App Delivery',
      description: 'Full-stack web and mobile apps that bring your AI products and automated workflows to real users.'
    }
  ]

  const stats = [
    { number: '150+', label: 'AI & Digital Projects' },
    { number: '50+', label: 'Clients Worldwide' },
    { number: '5+', label: 'Years in AI & Tech' },
    { number: '24/7', label: 'Support Available' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-black text-gray-900 overflow-hidden min-h-screen flex items-center"
        onMouseMove={handleHeroPointerMove}
        onMouseLeave={resetHeroPointer}
      >
        {/* Network Animation Background */}
        <div className="absolute inset-0 overflow-hidden">
          <NetworkAnimation />
        </div>
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="pointer-events-none absolute left-[58%] top-[18%] h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl"
        />
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="pointer-events-none absolute bottom-[8%] left-[12%] h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="text-center lg:text-left space-y-6 lg:space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400"></span>
                  </span>
                  <span className="bg-gradient-to-r from-cyan-300 to-blue-400 text-transparent bg-clip-text text-xs sm:text-sm font-semibold tracking-[0.15em] uppercase">
                    AI / ML & Automation
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="block text-white">Building the Future with</span>
                  <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 text-transparent bg-clip-text mt-2 transition-all duration-500 ease-in-out">
                    {words[currentWord]}
                  </span>
                </h1>
              </div>
              
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                MashGen delivers AI/ML projects, intelligent automation, web & app development, custom model training, and curated datasets for LLMs — so your business can move faster with smarter systems.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center lg:justify-start pt-4">
                <Link
                  to="/services"
                  className="button-shine group relative bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300"
                >
                  <span className="relative z-10">Explore Services</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
                <Link
                  to="/contact"
                  className="group relative border border-cyan-400/70 bg-cyan-400/5 backdrop-blur-sm text-cyan-300 px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg hover:-translate-y-1 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300"
                >
                  <span className="relative z-10">Get In Touch</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 text-xs font-medium text-slate-400 lg:justify-start sm:text-sm">
                <span className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  Built around your workflow
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  Production-ready delivery
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  Ongoing optimization
                </span>
              </div>
            </div>
            
            <motion.div
              style={{
                rotateX: heroRotateX,
                rotateY: heroRotateY,
                transformPerspective: 1200
              }}
              className="relative mt-10 pb-8 lg:mt-0 lg:pb-0"
            >
              <AutomationFlow />
            </motion.div>
          </div>
        </div>
        
        {/* Enhanced Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L1440 120L1440 0C1440 0 1140 60 720 60C300 60 0 0 0 0L0 120Z" fill="#071426"/>
          </svg>
        </div>
      </section>

      <CapabilityMarquee />

      {/* Features Section */}
      <section className="dark-brand-section ambient-section py-16 sm:py-20 lg:py-24 overflow-hidden">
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
              From training models and shipping datasets to Call AI Agents, support, marketing, and SEO automation — we turn AI into measurable business outcomes.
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
                className="premium-card group relative bg-white/90 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-cyan-500/10 border border-gray-200 hover:border-cyan-300 transition-all duration-300"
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

      <AutomationShowcase />

      {/* Stats Section */}
      <section className="animated-gradient py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-blue-600 via-purple-700 to-indigo-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent"></div>
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400 rounded-full filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-violet-400 rounded-full filter blur-3xl opacity-20"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-300 to-violet-300 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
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
                <div className="text-3xl sm:text-4xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-300 text-transparent bg-clip-text mb-2 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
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
      <section className="dark-brand-section ambient-section py-16 sm:py-20 lg:py-24 relative overflow-hidden">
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
              AI/ML engineering, intelligent automation, model training, LLM datasets, and full-stack web & app development — under one roof.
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
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">🤖</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">AI / ML Projects</h3>
                  <p className="text-sm sm:text-base text-blue-100 leading-relaxed">Custom models, ML pipelines, and intelligent systems tailored to your business problems.</p>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full filter blur-xl"></div>
              </div>
              </Link>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Link to="/services" className="group cursor-pointer block">
              <div className="relative bg-gradient-to-br from-cyan-400 via-cyan-500 to-blue-600 p-6 sm:p-8 rounded-3xl text-white h-64 sm:h-72 flex flex-col justify-between transform group-hover:scale-105 group-hover:-rotate-1 transition-all duration-500 shadow-xl group-hover:shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">⚙️</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">AI Automation</h3>
                  <p className="text-sm sm:text-base text-cyan-50 leading-relaxed">Call AI Agents, customer support, SEO, digital & email marketing, and process automation — powered by AI.</p>
                </div>
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-white/10 rounded-full filter blur-xl"></div>
              </div>
              </Link>
            </motion.div>
            
            <motion.div variants={slideRightVariants} className="md:col-span-2 lg:col-span-1">
              <Link to="/services" className="group cursor-pointer block">
              <div className="relative bg-gradient-to-br from-violet-500 via-indigo-600 to-blue-700 p-6 sm:p-8 rounded-3xl text-white h-64 sm:h-72 flex flex-col justify-between transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-500 shadow-xl group-hover:shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 transform group-hover:scale-110 transition-transform duration-300">🧠</div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Models & Datasets</h3>
                  <p className="text-sm sm:text-base text-violet-100 leading-relaxed">Build and train models plus hands-on, production-ready datasets for LLM and ML training.</p>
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
      <section className="animated-gradient py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-cyan-300 to-violet-300 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Let's Work Together
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold mb-6 sm:mb-8 leading-tight">
              Ready to Start Your 
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 text-transparent bg-clip-text">
                Next Project?
              </span>
            </h2>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-300 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed">
              Whether you need Call AI Agents, AI automation, a custom model, LLM training data, or a full web/app build — let's map the right solution for your goals.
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
                to="/services"
                className="group relative border-2 border-white/30 backdrop-blur-sm text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg hover:bg-white/10 transform hover:scale-105 transition-all duration-300 shadow-xl w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Explore Services
                  <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-white/20">
              <p className="text-sm sm:text-base text-gray-400 mb-6">Trusted by 50+ teams building with AI</p>
              <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-14">
                <img
                  src="/turing-logo.svg"
                  alt="Turing"
                  className="h-7 sm:h-9 w-auto max-w-32 object-contain opacity-75 hover:opacity-100 transition-opacity"
                />
                <img
                  src="/micro1-logo.svg"
                  alt="micro1"
                  className="h-7 sm:h-9 w-auto max-w-32 object-contain brightness-0 invert opacity-75 hover:opacity-100 transition-opacity"
                />
                <img
                  src="/mercor-logo.png"
                  alt="Mercor"
                  className="h-8 sm:h-10 w-auto max-w-36 object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
                <img
                  src="/scale-ai-logo.svg"
                  alt="Scale AI"
                  className="h-7 sm:h-9 w-auto max-w-32 object-contain brightness-0 invert opacity-75 hover:opacity-100 transition-opacity"
                />
                <img
                  src="/surge-ai-logo.svg"
                  alt="Surge AI"
                  className="h-7 sm:h-9 w-auto max-w-32 object-contain opacity-75 hover:opacity-100 transition-opacity"
                />
                <img
                  src="/appen-logo.svg"
                  alt="Appen"
                  className="h-7 sm:h-9 w-auto max-w-32 object-contain opacity-75 hover:opacity-100 transition-opacity"
                />
                <img
                  src="/toloka-logo.svg"
                  alt="Toloka"
                  className="h-7 sm:h-9 w-auto max-w-32 object-contain opacity-75 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
