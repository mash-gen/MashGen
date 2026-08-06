import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import NetworkAnimation from '../components/NetworkAnimation'
import useScrollAnimation from '../hooks/useScrollAnimation'

const SHOW_TESTIMONIALS = false

const Services = () => {
  useScrollAnimation()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const services = [
    {
      icon: '🤖',
      title: 'AI / ML Projects',
      description: 'Turn your business data into intelligent systems that predict, recommend, classify, and make better decisions at scale.',
      outcome: 'Make faster, data-backed decisions',
      features: [
        {
          title: 'AI opportunity discovery',
          detail: 'We identify the highest-value use cases, define success metrics, and build a practical roadmap around your goals.'
        },
        {
          title: 'Custom machine learning systems',
          detail: 'Purpose-built predictive, recommendation, classification, vision, and language solutions for your workflows.'
        },
        {
          title: 'Production-ready deployment',
          detail: 'Your model is integrated into secure APIs, dashboards, and existing systems so teams can use it every day.'
        },
        {
          title: 'Continuous performance improvement',
          detail: 'We monitor accuracy, business impact, and data drift, then retrain and optimize as your needs evolve.'
        }
      ],
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: '⚙️',
      title: 'AI Automation',
      description: 'Replace repetitive work with intelligent, always-on workflows — Call AI Agents, customer support, SEO, marketing, email, and operations that run automatically.',
      outcome: 'Save time while growing operations',
      features: [
        {
          title: 'Call AI Agents',
          detail: 'Deploy voice AI agents that answer inbound calls, qualify leads, book appointments, handle FAQs, transfer complex cases to humans, and follow up with customers 24/7 in a natural conversational voice.'
        },
        {
          title: 'AI customer support',
          detail: 'Deliver instant, brand-aware answers across chat and email, with smart escalation to your human team when needed.'
        },
        {
          title: 'SEO & content automation',
          detail: 'Automate keyword research, content briefs, optimization, internal linking, and performance reporting.'
        },
        {
          title: 'Digital & email marketing',
          detail: 'Create personalized campaigns, segment audiences, nurture leads, and trigger follow-ups based on customer behavior.'
        },
        {
          title: 'End-to-end workflow automation',
          detail: 'Connect your tools and automate lead handling, data entry, reporting, approvals, onboarding, and internal operations.'
        }
      ],
      gradient: 'from-blue-600 to-cyan-500'
    },
    {
      icon: '🧠',
      title: 'Model Build & Train',
      description: 'Build a model that understands your industry, terminology, data, and quality standards instead of relying on generic AI.',
      outcome: 'Own intelligence tailored to your domain',
      features: [
        {
          title: 'Domain-specific model training',
          detail: 'Train models around your proprietary knowledge, customer language, operational data, and specialized use cases.'
        },
        {
          title: 'LLM fine-tuning & alignment',
          detail: 'Improve tone, reasoning, instruction-following, and task accuracy for the behavior your product requires.'
        },
        {
          title: 'Evaluation & safety testing',
          detail: 'Benchmark quality, reliability, bias, hallucinations, and edge cases before your model reaches real users.'
        },
        {
          title: 'Cost & speed optimization',
          detail: 'Reduce inference cost and response time while preserving the quality needed for a scalable production system.'
        }
      ],
      gradient: 'from-violet-500 via-indigo-500 to-blue-500'
    },
    {
      icon: '📚',
      title: 'LLM Training Datasets',
      description: 'Give your models the expert-created, carefully reviewed data they need to learn complex skills and perform reliably.',
      outcome: 'Better data for better model performance',
      features: [
        {
          title: 'Expert-created training data',
          detail: 'Hands-on datasets produced by qualified contributors for coding, reasoning, language, domain, and multimodal tasks.'
        },
        {
          title: 'Instruction & conversation datasets',
          detail: 'High-quality prompts, responses, multi-turn conversations, preference pairs, and reasoning examples.'
        },
        {
          title: 'Human evaluation & red teaming',
          detail: 'Evaluate model outputs for accuracy, safety, relevance, and preference while uncovering difficult failure modes.'
        },
        {
          title: 'Multi-stage quality assurance',
          detail: 'Clear guidelines, expert review, consensus checks, and measurable quality controls produce dependable data at scale.'
        }
      ],
      gradient: 'from-cyan-500 via-blue-500 to-violet-600'
    },
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Launch fast, polished web experiences that turn complex AI capabilities into products customers enjoy using.',
      outcome: 'Convert ideas into scalable web products',
      features: [
        {
          title: 'Custom websites & web platforms',
          detail: 'Responsive company websites, customer portals, marketplaces, SaaS platforms, and internal business systems.'
        },
        {
          title: 'AI-powered product experiences',
          detail: 'Embed assistants, recommendations, intelligent search, document analysis, and generative features into your product.'
        },
        {
          title: 'Conversion-focused user journeys',
          detail: 'Clear messaging, intuitive navigation, and purposeful calls to action designed to turn visitors into customers.'
        },
        {
          title: 'Secure, scalable delivery',
          detail: 'Reliable architecture, performance optimization, analytics, and deployment prepared for growth from day one.'
        }
      ],
      gradient: 'from-blue-700 via-indigo-800 to-slate-950'
    },
    {
      icon: '📱',
      title: 'App Development',
      description: 'Put intelligent, real-time experiences directly in your customers’ hands with polished mobile applications.',
      outcome: 'Create mobile experiences users return to',
      features: [
        {
          title: 'iOS & Android product development',
          detail: 'Customer-facing and internal apps designed for smooth performance across devices and screen sizes.'
        },
        {
          title: 'AI features built into the journey',
          detail: 'Add voice, image analysis, smart recommendations, chat, personalization, and automated assistance.'
        },
        {
          title: 'Engagement & retention systems',
          detail: 'Thoughtful onboarding, push notifications, offline access, subscriptions, and personalized user experiences.'
        },
        {
          title: 'Launch and ongoing improvement',
          detail: 'App store preparation, release support, analytics, maintenance, and continuous enhancement after launch.'
        }
      ],
      gradient: 'from-blue-500 to-cyan-400'
    }
  ]

  // Auto-advance carousel
  useEffect(() => {
    if (SHOW_TESTIMONIALS && !isPaused) {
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
      description: 'We map your goals, data sources, workflows, and where AI or automation will create the most value.',
      icon: '🔍'
    },
    {
      step: '02',
      title: 'Data & Scope',
      description: 'We define datasets, success metrics, model or automation scope, and delivery milestones.',
      icon: '📋'
    },
    {
      step: '03',
      title: 'Build & Train',
      description: 'We build pipelines, train or fine-tune models, and configure Call AI Agents plus automation for support, SEO, and marketing.',
      icon: '🧠'
    },
    {
      step: '04',
      title: 'Productize',
      description: 'We wrap AI in web/apps, APIs, and dashboards so your team and customers can use it daily.',
      icon: '⚙️'
    },
    {
      step: '05',
      title: 'Evaluate',
      description: 'Rigorous testing on accuracy, latency, cost, and UX before anything goes live.',
      icon: '🧪'
    },
    {
      step: '06',
      title: 'Launch & Improve',
      description: 'We deploy, monitor, retrain, and iterate so your AI systems keep getting better.',
      icon: '🚀'
    }
  ]

  const testimonials = [
    {
      name: 'Jennifer Smith',
      company: 'TechStart Inc.',
      text: 'MashGen built our support automation and fine-tuned a domain model — response times dropped and our team finally scaled without hiring overnight.',
      rating: 5
    },
    {
      name: 'Mark Johnson',
      company: 'RetailCorp',
      text: 'Their LLM training dataset and marketing automation stack cleaned up our SEO and email workflows. Results showed up within the first quarter.',
      rating: 5
    },
    {
      name: 'Sarah Wilson',
      company: 'HealthPlus',
      text: 'They trained our models and shipped the mobile app that puts AI insights in clinicians’ hands. Partnership we still rely on.',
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
            AI/ML projects, intelligent automation, model training, LLM datasets, and web & app development — built for real business outcomes.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="dark-brand-section ambient-section py-20 overflow-hidden">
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
              Explore our AI-focused services — from training models and preparing datasets to automating growth workflows and shipping products.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="premium-card scroll-animate group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/10 transform hover:-translate-y-2 transition-all duration-500 border border-white" data-animation={index % 2 === 0 ? 'slide-left' : 'slide-right'} style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`relative bg-gradient-to-br ${service.gradient} p-8 sm:p-10 text-white overflow-hidden`}>
                  <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full bg-white/10 group-hover:scale-125 transition-transform duration-700"></div>
                  <div className="absolute -bottom-20 -left-12 w-40 h-40 rounded-full bg-black/10"></div>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-5 mb-5">
                      <div className="text-5xl sm:text-6xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">{service.icon}</div>
                      <span className="rounded-full border border-white/30 bg-white/15 backdrop-blur-sm px-4 py-2 text-xs sm:text-sm font-semibold text-right">
                        {service.outcome}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-3">{service.title}</h3>
                    <p className="text-base sm:text-lg leading-relaxed text-white/90">{service.description}</p>
                  </div>
                </div>
                
                <div className="p-7 sm:p-9 flex flex-col h-[calc(100%-1px)]">
                  <div className="mb-8">
                    <h4 className="flex items-center text-lg font-bold text-gray-900 mb-5">
                      <span className={`w-8 h-1 rounded-full bg-gradient-to-r ${service.gradient} mr-3`}></span>
                      What you get
                    </h4>
                    <ul className="grid gap-4">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-4 rounded-2xl bg-gray-50 border border-gray-100 p-4 hover:bg-cyan-50 hover:border-cyan-200 transition-colors duration-300">
                          <span className={`mt-0.5 flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br ${service.gradient} text-white flex items-center justify-center text-sm font-bold shadow-md`}>
                            ✓
                          </span>
                          <div>
                            <h5 className="font-bold text-gray-900 mb-1">{feature.title}</h5>
                            <p className="text-sm text-gray-600 leading-relaxed">{feature.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link
                    to="/contact"
                    className={`mt-auto group/button flex items-center justify-center gap-2 bg-gradient-to-r ${service.gradient} text-white px-6 py-4 rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 font-bold`}
                  >
                    Discuss Your {service.title} Project
                    <svg className="w-5 h-5 group-hover/button:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="dark-brand-section ambient-section py-20 overflow-hidden">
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
                <div className="premium-card bg-gradient-to-br from-slate-900 to-blue-950 p-8 rounded-2xl border border-cyan-400/15 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300">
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

      {/* Set SHOW_TESTIMONIALS to true to restore this section later. */}
      {SHOW_TESTIMONIALS && (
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
                          <span key={i} className="text-cyan-300 text-3xl">★</span>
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
      )}

      {/* CTA Section */}
      <section className="animated-gradient py-20 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 text-white">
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
              to="/about"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-200"
            >
              About MashGen
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
