import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import NetworkAnimation from '../components/NetworkAnimation'
import useScrollAnimation from '../hooks/useScrollAnimation'

const Services = () => {
  useScrollAnimation()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Cross-browser Compatible'],
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      price: 'Starting from $2,999',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android',
      features: ['Native Performance', 'Offline Support', 'Push Notifications', 'App Store Ready'],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      price: 'Starting from $4,999',
      gradient: 'from-blue-600 to-cyan-500'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'User-centered design that creates engaging and intuitive experiences',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
      technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision'],
      price: 'Starting from $1,999',
      gradient: 'from-yellow-400 to-red-500'
    },
    {
      icon: '🛒',
      title: 'E-commerce Solutions',
      description: 'Complete online store solutions with payment integration and inventory management',
      features: ['Payment Gateway', 'Inventory Management', 'Order Tracking', 'Admin Dashboard'],
      technologies: ['Shopify', 'WooCommerce', 'Stripe', 'PayPal'],
      price: 'Starting from $3,999',
      gradient: 'from-red-500 to-yellow-400'
    },
    {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment solutions',
      features: ['Auto Scaling', 'Load Balancing', 'Backup & Recovery', '24/7 Monitoring'],
      technologies: ['AWS', 'Google Cloud', 'Azure', 'Docker'],
      price: 'Starting from $1,499',
      gradient: 'from-gray-800 to-black'
    },
    {
      icon: '📊',
      title: 'Digital Marketing',
      description: 'Comprehensive digital marketing strategies to grow your online presence',
      features: ['SEO Optimization', 'Social Media', 'Content Marketing', 'Analytics'],
      technologies: ['Google Analytics', 'SEMrush', 'Mailchimp', 'Hootsuite'],
      price: 'Starting from $999/month',
      gradient: 'from-blue-500 to-cyan-400'
    }
  ]

  // Auto-advance carousel
  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length)
      }, 4000) // Change slide every 4 seconds
      
      return () => clearInterval(timer)
    }
  }, [isPaused])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We start by understanding your business goals, target audience, and project requirements.',
      icon: '🔍'
    },
    {
      step: '02',
      title: 'Planning',
      description: 'We create a detailed project plan with timelines, milestones, and deliverables.',
      icon: '📋'
    },
    {
      step: '03',
      title: 'Design',
      description: 'Our design team creates wireframes, mockups, and prototypes for your approval.',
      icon: '🎨'
    },
    {
      step: '04',
      title: 'Development',
      description: 'We build your solution using best practices and cutting-edge technologies.',
      icon: '⚙️'
    },
    {
      step: '05',
      title: 'Testing',
      description: 'Rigorous testing ensures your solution works flawlessly across all platforms.',
      icon: '🧪'
    },
    {
      step: '06',
      title: 'Launch',
      description: 'We deploy your solution and provide ongoing support and maintenance.',
      icon: '🚀'
    }
  ]

  const testimonials = [
    {
      name: 'Jennifer Smith',
      company: 'TechStart Inc.',
      text: 'MashGen transformed our online presence with a beautiful, functional website that exceeded our expectations.',
      rating: 5
    },
    {
      name: 'Mark Johnson',
      company: 'RetailCorp',
      text: 'The e-commerce solution they built increased our online sales by 300% within the first quarter.',
      rating: 5
    },
    {
      name: 'Sarah Wilson',
      company: 'HealthPlus',
      text: 'Their mobile app development expertise helped us reach thousands of new customers.',
      rating: 5
    }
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
              What We Offer
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">Services</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Comprehensive digital solutions tailored to your business needs. From web development to digital marketing, we've got you covered.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Our Expertise
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">Offer</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of services designed to help your business thrive in the digital world.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="scroll-animate bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300" data-animation={index % 3 === 0 ? 'slide-left' : index % 3 === 1 ? 'slide-up' : 'slide-right'} style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`bg-gradient-to-br ${service.gradient} p-8 text-white text-center`}>
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-sm opacity-90">{service.description}</p>
                </div>
                
                <div className="p-6">
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <span className="text-green-500 mr-2">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">{service.price}</span>
                      <Link
                        to="/contact"
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 text-sm font-medium"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology to ensure your project is delivered on time, on budget, and exceeds expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <div key={index} className="scroll-animate relative" data-animation="fade-scale" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl border border-blue-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold mr-4">
                      {step.step}
                    </div>
                    <div className="text-3xl">{step.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Custom Carousel */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-purple-50 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full opacity-30 blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-200 rounded-full opacity-30 blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Testimonials
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it. Here's what our satisfied clients have to say about our services.
            </p>
          </div>
          
          {/* Carousel Container */}
          <div 
            className="relative max-w-4xl mx-auto"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Testimonial Cards */}
            <div className="relative overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="min-w-full px-4">
                    <div className="bg-white/80 backdrop-blur-sm p-10 md:p-12 rounded-2xl border border-blue-200 shadow-2xl hover:shadow-blue-300/50 transition-all duration-300">
                      {/* Star Rating */}
                      <div className="flex justify-center mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-3xl">★</span>
                        ))}
                      </div>
                      
                      {/* Quote */}
                      <div className="mb-8 relative">
                        <span className="text-blue-400 text-7xl absolute -top-6 -left-4 opacity-20">"</span>
                        <p className="text-gray-800 text-lg md:text-xl italic leading-relaxed text-center pl-6">
                          {testimonial.text}
                        </p>
                      </div>
                      
                      {/* Client Info */}
                      <div className="border-t border-gray-300 pt-6 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-2xl mr-4 shadow-lg">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div className="text-left">
                          <div className="font-semibold text-gray-900 text-lg">{testimonial.name}</div>
                          <div className="text-blue-600 text-sm">{testimonial.company}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-3 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    currentSlide === index
                      ? 'w-12 h-3 bg-gradient-to-r from-cyan-500 to-blue-600'
                      : 'w-3 h-3 bg-gray-400 hover:bg-gray-500'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Let's discuss your project requirements and create a custom solution that drives your business forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Start Your Project
            </Link>
            <Link
              to="/portfolio"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-200"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
