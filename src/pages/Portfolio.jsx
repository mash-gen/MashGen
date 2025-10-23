import { useState } from 'react'
import { Link } from 'react-router-dom'
import NetworkAnimation from '../components/NetworkAnimation'
import useScrollAnimation from '../hooks/useScrollAnimation'

const Portfolio = () => {
  useScrollAnimation()
  const [activeFilter, setActiveFilter] = useState('all')

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'ecommerce', name: 'E-commerce' },
    { id: 'design', name: 'UI/UX Design' }
  ]

  const projects = [
    {
      id: 1,
      title: 'TechStart Website',
      category: 'web',
      description: 'Modern responsive website for a technology startup',
      image: '🌐',
      technologies: ['React', 'Node.js', 'MongoDB'],
      client: 'TechStart Inc.',
      year: '2024',
      link: '#',
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      title: 'HealthPlus Mobile App',
      category: 'mobile',
      description: 'Healthcare mobile application for patient management',
      image: '📱',
      technologies: ['React Native', 'Firebase', 'Redux'],
      client: 'HealthPlus Medical',
      year: '2024',
      link: '#',
      color: 'from-green-500 to-blue-500'
    },
    {
      id: 3,
      title: 'RetailCorp E-store',
      category: 'ecommerce',
      description: 'Full-featured e-commerce platform with payment integration',
      image: '🛒',
      technologies: ['Shopify', 'React', 'Stripe'],
      client: 'RetailCorp',
      year: '2023',
      link: '#',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      title: 'FinanceApp Dashboard',
      category: 'design',
      description: 'Clean and intuitive dashboard design for financial application',
      image: '📊',
      technologies: ['Figma', 'Adobe XD', 'Principle'],
      client: 'FinanceApp Ltd.',
      year: '2024',
      link: '#',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 5,
      title: 'EduLearn Platform',
      category: 'web',
      description: 'Online learning platform with video streaming and assessments',
      image: '📚',
      technologies: ['Vue.js', 'Laravel', 'MySQL'],
      client: 'EduLearn Academy',
      year: '2023',
      link: '#',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      id: 6,
      title: 'FoodDelivery App',
      category: 'mobile',
      description: 'Food delivery mobile app with real-time tracking',
      image: '🍕',
      technologies: ['Flutter', 'Node.js', 'MongoDB'],
      client: 'QuickEats',
      year: '2024',
      link: '#',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 7,
      title: 'FashionBrand Store',
      category: 'ecommerce',
      description: 'Luxury fashion e-commerce with AR try-on feature',
      image: '👗',
      technologies: ['Next.js', 'Stripe', 'AR.js'],
      client: 'LuxeFashion',
      year: '2023',
      link: '#',
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 8,
      title: 'CorporateHub Intranet',
      category: 'web',
      description: 'Internal communication platform for large corporation',
      image: '🏢',
      technologies: ['Angular', 'ASP.NET', 'SQL Server'],
      client: 'MegaCorp Industries',
      year: '2024',
      link: '#',
      color: 'from-gray-600 to-gray-800'
    },
    {
      id: 9,
      title: 'TravelApp UI Kit',
      category: 'design',
      description: 'Complete UI kit for travel and booking applications',
      image: '✈️',
      technologies: ['Sketch', 'InVision', 'Zeplin'],
      client: 'WanderLust Travel',
      year: '2023',
      link: '#',
      color: 'from-cyan-500 to-blue-500'
    }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const stats = [
    { number: '150+', label: 'Projects Completed' },
    { number: '50+', label: 'Happy Clients' },
    { number: '15+', label: 'Awards Won' },
    { number: '99%', label: 'Client Satisfaction' }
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
              Our Work
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">Portfolio</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Explore our collection of successful projects and see how we've helped businesses transform their digital presence.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text mb-2">{stat.number}</div>
                <div className="text-lg text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  activeFilter === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-md'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="scroll-animate group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300" data-animation={index % 3 === 0 ? 'slide-left' : index % 3 === 1 ? 'slide-up' : 'slide-right'} style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`bg-gradient-to-br ${project.color} p-8 text-white text-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black opacity-20"></div>
                  <div className="relative z-10">
                    <div className="text-6xl mb-4">{project.image}</div>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm opacity-90">{project.description}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-500">Client: {project.client}</span>
                    <span className="text-sm text-gray-500">{project.year}</span>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      View Project
                    </a>
                    <Link
                      to="/contact"
                      className="flex-1 border border-blue-600 text-blue-600 text-center py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
                    >
                      Similar Project
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Try selecting a different category to see more projects.</p>
            </div>
          )}
        </div>
      </section>

      {/* Process Showcase */}
      <section className="py-20 bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Creative Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every project follows our proven methodology to ensure exceptional results and client satisfaction.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <span className="text-3xl">💡</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Ideation</h3>
              <p className="text-gray-600">Brainstorming and conceptualizing innovative solutions</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors">
                <span className="text-3xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Design</h3>
              <p className="text-gray-600">Creating beautiful and functional user experiences</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
                <span className="text-3xl">⚙️</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Development</h3>
              <p className="text-gray-600">Building robust and scalable solutions</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-200 transition-colors">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Launch</h3>
              <p className="text-gray-600">Deploying and optimizing for maximum impact</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Client Success Stories</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Here's what our clients have to say about working with MashGen.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">"MashGen delivered exactly what we needed - a modern, fast website that perfectly represents our brand."</p>
              <div>
                <div className="font-semibold">Jennifer Smith</div>
                <div className="text-blue-400 text-sm">CEO, TechStart Inc.</div>
              </div>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">"The mobile app they created has been a game-changer for our business. User engagement increased by 400%."</p>
              <div>
                <div className="font-semibold">Dr. Sarah Wilson</div>
                <div className="text-blue-400 text-sm">Founder, HealthPlus Medical</div>
              </div>
            </div>
            
            <div className="bg-gray-800 p-8 rounded-xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">"Professional, reliable, and incredibly talented. They exceeded our expectations in every way."</p>
              <div>
                <div className="font-semibold">Mark Johnson</div>
                <div className="text-blue-400 text-sm">Director, RetailCorp</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Let's create something amazing together. Contact us to discuss your project and get a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Start Your Project
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-200"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Portfolio
