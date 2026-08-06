import { useState } from 'react'
import NetworkAnimation from '../components/NetworkAnimation'
import useScrollAnimation from '../hooks/useScrollAnimation'

const SHOW_OFFICE_HOURS_AND_SOCIAL = false
const SHOW_OFFICE_MAP = true

const OFFICE_EMAIL = 'mashgen4315@gmail.com'
const OFFICE_PHONE = '+971-586871537'
const OFFICE_ADDRESS_LINE = "672J+W42 - Zaa'beel Second - Za'abeel"
const OFFICE_ADDRESS_CITY = 'Dubai - United Arab Emirates'
const OFFICE_ADDRESS_FULL = `${OFFICE_ADDRESS_LINE} - ${OFFICE_ADDRESS_CITY}`
const OFFICE_MAP_EMBED = "https://maps.google.com/maps?q=672J%2BW42%20Zaa'beel%20Second%20Za'abeel%20Dubai%20United%20Arab%20Emirates&z=16&output=embed"
const OFFICE_MAP_DIRECTIONS = "https://www.google.com/maps/search/?api=1&query=672J%2BW42+Zaa'beel+Second+Za'abeel+Dubai+United+Arab+Emirates"

const Contact = () => {
  useScrollAnimation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        budget: '',
        message: ''
      })
    }, 3000)
  }

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      details: OFFICE_EMAIL,
      subDetails: 'We reply within 24 hours',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: OFFICE_PHONE,
      subDetails: 'Available during business hours',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      details: OFFICE_ADDRESS_LINE,
      subDetails: OFFICE_ADDRESS_CITY,
      color: 'from-violet-500 to-indigo-600'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      details: 'Available 24/7',
      subDetails: 'Instant support',
      color: 'from-gray-800 to-black'
    }
  ]

  const services = [
    'AI / ML Projects',
    'AI Automation (Call AI Agents, Support, SEO, Marketing)',
    'Model Build & Train',
    'LLM Training Datasets',
    'Web Development',
    'App Development',
    'Other'
  ]

  const budgetRanges = [
    'Under $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000+',
    'Let\'s discuss'
  ]

  const faqs = [
    {
      question: 'What kinds of AI projects do you take on?',
      answer: 'Custom ML systems, LLM fine-tuning, RAG assistants, Call AI Agents, AI customer support, SEO and marketing automation, email workflows, and the web/apps that productize them.'
    },
    {
      question: 'Do you provide datasets for LLM training?',
      answer: 'Yes. We collect, clean, label, and package hands-on datasets — including instruction/chat formats — ready for training or fine-tuning your models.'
    },
    {
      question: 'Can you automate support and marketing for us?',
      answer: 'Absolutely. We design AI automation for Call AI Agents, customer support, SEO, digital marketing, email campaigns, and other operational workflows.'
    },
    {
      question: 'Do you also build the product around the model?',
      answer: 'Yes. We develop web and mobile apps, APIs, and dashboards so your AI and automations are usable by customers and internal teams.'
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
              Let's Connect
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Ready to automate with Call AI Agents, train a model, prepare LLM datasets, or ship a web/app product? Let's talk about your project.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="dark-brand-section ambient-section py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text text-sm sm:text-base font-semibold tracking-wide uppercase">
                Contact Methods
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How to <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">Reach Us</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the method that works best for you. We're here to help and respond quickly to all inquiries.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="premium-card scroll-animate bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/10 transform hover:-translate-y-2 transition-all duration-300 border border-white" data-animation={index % 2 === 0 ? 'slide-left' : 'slide-right'} style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`bg-gradient-to-br ${info.color} p-6 text-white text-center`}>
                  <div className="text-4xl mb-3">{info.icon}</div>
                  <h3 className="text-xl font-bold">{info.title}</h3>
                </div>
                <div className="p-6 text-center">
                  <p className="font-semibold text-gray-900 mb-1">{info.details}</p>
                  <p className="text-gray-600 text-sm">{info.subDetails}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="dark-brand-section ambient-section py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 p-8 rounded-2xl">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <div className="text-6xl mb-4">✅</div>
                    <h3 className="text-2xl font-bold text-green-600 mb-2">Message Sent!</h3>
                    <p className="text-gray-600">Thank you for your inquiry. We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        placeholder="Your company name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                          Service Needed
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                          Budget Range
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                        >
                          <option value="">Select budget range</option>
                          {budgetRanges.map((range, index) => (
                            <option key={index} value={range}>{range}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Project Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                        placeholder="Tell us about your project, goals, and any specific requirements..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              {/* Why Choose Us */}
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 p-8 rounded-2xl border border-cyan-400/15">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose MashGen?</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">🤖</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">AI Expertise</h4>
                      <p className="text-gray-600 text-sm">Models, datasets, and automation built for production</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">⚡</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Fast Response</h4>
                      <p className="text-gray-600 text-sm">We respond to all inquiries within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">🎯</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Tailored Solutions</h4>
                      <p className="text-gray-600 text-sm">Scoped to your data, workflows, and ROI goals</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="text-2xl mr-4">🤝</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Long-term Partnership</h4>
                      <p className="text-gray-600 text-sm">Retraining, monitoring, and product iteration included</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Set SHOW_OFFICE_HOURS_AND_SOCIAL to true to restore later. */}
              {SHOW_OFFICE_HOURS_AND_SOCIAL && (
                <>
              {/* Office Hours */}
              <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Office Hours</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-semibold">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-semibold">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="font-semibold">Closed</span>
                  </div>
                  <div className="border-t pt-3 mt-4">
                    <p className="text-sm text-blue-600">
                      📧 Email support available 24/7<br/>
                      🚨 Emergency support: +971-586871537
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gray-900 text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
                <p className="text-gray-300 mb-6">Stay updated with our latest projects and insights</p>
                <div className="flex space-x-4">
                  <a href="#" className="bg-blue-600 p-3 rounded-lg hover:bg-blue-700 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </a>
                  <a href="#" className="bg-blue-800 p-3 rounded-lg hover:bg-blue-900 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="#" className="bg-purple-600 p-3 rounded-lg hover:bg-purple-700 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378 0 0-.599 2.282-.744 2.840-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  </a>
                  <a href="#" className="bg-red-600 p-3 rounded-lg hover:bg-red-700 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                </div>
              </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="dark-brand-section ambient-section py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get quick answers to common questions about our services and process.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {faqs.map((faq, index) => (
              <div key={index} className="premium-card bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10 border border-white transition-all duration-300">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Office map */}
      {SHOW_OFFICE_MAP && (
      <section className="dark-brand-section py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Find Our Office</h2>
            <p className="text-xl text-gray-600">Located in Za'abeel, Dubai</p>
          </div>
          
          <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden h-96 shadow-xl border border-gray-300">
            {/* Embedded Google Maps */}
            <iframe
              src={OFFICE_MAP_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MashGen Office Location"
              className="absolute inset-0"
            ></iframe>
            
            {/* Map Overlay with Address */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-1">MashGen Office</h3>
                <p className="text-gray-200 text-sm mb-3">{OFFICE_ADDRESS_FULL}</p>
                <a 
                  href={OFFICE_MAP_DIRECTIONS}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-lg text-sm font-semibold"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
    </div>
  )
}

export default Contact
