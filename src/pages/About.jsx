import NetworkAnimation from '../components/NetworkAnimation'
import AnimatedSection from '../components/AnimatedSection'
import { motion } from 'framer-motion'

const About = () => {
  const team = [
    {
      name: 'Mahad Ahmed',
      role: 'CEO',
      focus: 'Vision & Strategy',
      initials: 'MA',
      gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
      description: 'Leads MashGen’s vision and AI strategy — helping businesses adopt ML, automation, and data-driven products at scale.'
    },
    {
      name: 'Ubaid ul Hassan',
      role: 'CFO',
      focus: 'Finance & Growth',
      initials: 'UH',
      gradient: 'from-blue-400 via-cyan-500 to-indigo-600',
      description: 'Owns financial strategy, planning, and growth operations so MashGen can scale sustainably with every engagement.'
    },
    {
      name: 'Ahmad Shahbaz',
      role: 'AI / ML Lead',
      focus: 'Models & Training',
      initials: 'AS',
      gradient: 'from-violet-400 via-indigo-500 to-blue-500',
      description: 'Specializes in model architecture, training pipelines, fine-tuning, and production ML systems.'
    },
    {
      name: 'Sufiyan Naveed',
      role: 'AI Automation Lead',
      focus: 'Agents & Workflows',
      initials: 'SN',
      gradient: 'from-cyan-400 via-blue-500 to-violet-600',
      description: 'Designs AI automation for Call AI Agents, customer support, SEO, digital marketing, and email workflows.'
    },
    {
      name: 'Mahad Iqbal',
      role: 'Full Stack Web Development Lead',
      focus: 'Web Platforms',
      initials: 'MI',
      gradient: 'from-sky-400 via-blue-500 to-indigo-600',
      description: 'Builds modern web platforms, AI dashboards, and customer-facing products with scalable full-stack architecture.'
    },
    {
      name: 'Fahad Nasir',
      role: 'Full Stack App Development Lead',
      focus: 'Mobile Products',
      initials: 'FN',
      gradient: 'from-violet-400 via-blue-500 to-cyan-500',
      description: 'Delivers iOS and Android apps that ship AI features, automation, and real-time user experiences.'
    }
  ]

  const values = [
    {
      icon: '🤖',
      title: 'AI That Works',
      description: 'We ship practical AI — models, automations, and datasets that solve real business problems, not demos.'
    },
    {
      icon: '🤝',
      title: 'Partnership',
      description: 'We work beside your team to understand workflows, data, and goals before we automate or train.'
    },
    {
      icon: '📊',
      title: 'Data Quality',
      description: 'Great models start with great data. We prioritize clean, labeled, hands-on datasets for LLM and ML training.'
    },
    {
      icon: '🚀',
      title: 'End-to-End Delivery',
      description: 'From model training to web/app launch and marketing automation — we own the full delivery loop.'
    }
  ]

  const milestones = [
    { year: '2019', title: 'Company Founded', description: 'MashGen started with a focus on intelligent software and data-driven products.' },
    { year: '2020', title: 'First AI Client Work', description: 'Delivered early ML prototypes and automation for growth-stage companies.' },
    { year: '2021', title: 'Automation Practice', description: 'Expanded into Call AI Agents, AI customer support, SEO, and marketing automation services.' },
    { year: '2022', title: 'Model Training Desk', description: 'Launched dedicated model build/train and dataset preparation offerings.' },
    { year: '2023', title: '100+ Projects', description: 'Crossed 100 AI, automation, and digital product engagements.' },
    { year: '2024', title: 'LLM & Dataset Focus', description: 'Scaled hands-on dataset delivery and LLM fine-tuning for enterprise teams.' }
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
            We are an AI/ML company building intelligent automation, training models, curating LLM datasets, and shipping web & app products that put AI to work.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="dark-brand-section ambient-section py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Founded in 2019, MashGen grew from a clear belief: AI should solve operational problems — not just look impressive in a demo. We started by pairing strong engineering with machine learning, then expanded into full AI automation for Call AI Agents, support, SEO, digital marketing, and email.
                </p>
                <p>
                  Today we help startups and enterprises build and train models, prepare hands-on datasets for LLM training, and ship the web and mobile apps that bring those systems to users. Every engagement is grounded in your data, workflows, and business goals.
                </p>
                <p>
                  Whether you need Call AI Agents, an AI customer-support stack, a custom model pipeline, marketing automation, or a complete product build — MashGen is your partner from idea to production.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 text-white text-center transform rotate-3 shadow-2xl">
                <div className="text-6xl mb-4">🤖</div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 whitespace-nowrap">AI/ML & Automation</h3>
                <p className="text-blue-100">at the Core</p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-3xl p-6 text-slate-950 text-center transform -rotate-6 shadow-xl">
                <div className="text-4xl mb-2">🎯</div>
                <p className="font-semibold">Mission Driven</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="dark-brand-section ambient-section py-20 overflow-hidden">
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
                className="premium-card group bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10 border border-gray-200 hover:border-cyan-300 transition-all duration-300"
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
      <section className="relative py-24 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-[28rem] h-[28rem] bg-cyan-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-blue-600/20 rounded-full blur-3xl"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_45%)]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="bg-gradient-to-r from-cyan-300 to-blue-300 text-transparent bg-clip-text text-sm font-semibold tracking-wide uppercase">
                Leadership Team
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Meet the people behind{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 text-transparent bg-clip-text">MashGen</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              A hands-on leadership team spanning strategy, finance, AI/ML, automation, web, and app delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {team.map((member, index) => (
              <AnimatedSection
                key={index}
                animation="slideUp"
                delay={index * 0.08}
                className="group relative"
              >
                <div className={`absolute -inset-[1px] rounded-[1.6rem] bg-gradient-to-br ${member.gradient} opacity-60 blur-[1px] group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative h-full rounded-[1.55rem] bg-slate-900/90 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl group-hover:-translate-y-2 transition-transform duration-500">
                  <div className={`h-1.5 w-full bg-gradient-to-r ${member.gradient}`}></div>

                  <div className="p-7 sm:p-8">
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${member.gradient} text-white text-xl font-bold shadow-lg shadow-cyan-500/10`}>
                        <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative z-10 tracking-wide">{member.initials}</span>
                      </div>
                      <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-cyan-200">
                        {member.focus}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className={`inline-block mb-4 text-sm font-semibold bg-gradient-to-r ${member.gradient} text-transparent bg-clip-text`}>
                      {member.role}
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {member.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] text-slate-500">MashGen</span>
                      <span className={`h-2 w-2 rounded-full bg-gradient-to-r ${member.gradient} group-hover:scale-150 transition-transform duration-300`}></span>
                    </div>
                  </div>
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
      <section className="animated-gradient py-20 bg-gradient-to-br from-cyan-600 via-blue-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-black/20 to-transparent"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-violet-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="text-center lg:text-left">
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-cyan-200 to-violet-300 text-transparent bg-clip-text text-sm font-semibold tracking-wide uppercase">
                  Our Purpose
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-xl text-cyan-100 leading-relaxed">
                To help businesses adopt AI practically — through custom ML projects, intelligent automation across Call AI Agents, support and marketing, reliable model training, high-quality datasets, and the web/apps that make it all usable.
              </p>
            </div>
            <div className="text-center lg:text-left">
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-cyan-200 to-violet-300 text-transparent bg-clip-text text-sm font-semibold tracking-wide uppercase">
                  Our Future
                </span>
              </div>
              <h2 className="text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-xl text-cyan-100 leading-relaxed">
                To be the partner companies trust when they need AI that ships: models that perform, datasets that train well, automations that save time, and products that scale.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
