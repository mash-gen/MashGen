import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import IconButton from '@mui/material/IconButton'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import ScrollProgress from './ScrollProgress'

const SHOW_FOOTER_SOCIALS = false

const Layout = ({ children }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [theme, setTheme] = useState(() => window.localStorage.getItem('mashgen-theme') || 'dark')
  const location = useLocation()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('mashgen-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => current === 'dark' ? 'light' : 'dark')
  }

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    // { name: 'Portfolio', href: '/portfolio' }, // hidden for now — re-enable later
    { name: 'Contact Us', href: '/contact' },
  ]

  return (
    <div className="site-shell min-h-screen bg-slate-950 transition-colors duration-500">
      <ScrollProgress />
      {/* Header */}
      <header className="site-header bg-slate-950/85 backdrop-blur-xl shadow-[0_10px_40px_rgba(2,6,23,0.4)] sticky top-0 z-50 border-b border-cyan-400/15 transition-colors duration-500">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="group flex items-center space-x-2">
                <div className="relative w-10 h-10 lg:w-12 lg:h-12 transform group-hover:scale-105 transition-transform duration-300">
                  <img
                    src="/mashgen-mark-v2.png"
                    alt="MashGen"
                    className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.3)]"
                  />
                </div>
                <span className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">
                  MashGen
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2 lg:gap-3">
              <div className="ml-6 flex items-center space-x-1 lg:space-x-2">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`relative px-4 lg:px-6 py-2 lg:py-3 rounded-xl text-sm lg:text-base font-semibold transition-all duration-300 group overflow-hidden ${
                      location.pathname === item.href
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                        : item.name === 'Contact Us'
                          ? 'border border-cyan-400/40 bg-cyan-400/10 text-cyan-300 hover:-translate-y-0.5 hover:bg-cyan-500 hover:text-white hover:shadow-lg hover:shadow-cyan-500/20'
                          : 'text-slate-300 hover:-translate-y-0.5 hover:text-cyan-300 hover:bg-cyan-400/10'
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                    {location.pathname !== item.href && (
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    )}
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="theme-toggle flex items-center gap-2 rounded-xl border-2 border-cyan-400/50 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 px-4 py-2.5 text-sm font-bold text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300 hover:from-cyan-500/30 hover:to-blue-600/30 hover:text-white"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? (
                  <>
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="4" strokeWidth="2" />
                      <path strokeLinecap="round" strokeWidth="2" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                    </svg>
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                    </svg>
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>

            {/* Mobile controls */}
            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="theme-toggle flex items-center gap-1.5 rounded-xl border-2 border-cyan-400/50 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 px-3 py-2 text-xs font-bold text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.25)]"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? '☀ Light' : '☾ Dark'}
              </button>
              <IconButton
                onClick={() => setIsDrawerOpen(true)}
                sx={{ color: '#22d3ee' }}
              >
                <MenuIcon />
              </IconButton>
            </div>
          </div>

        </nav>

        {/* MUI Drawer for Mobile */}
        <Drawer
          anchor="left"
          open={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: 280,
              background: theme === 'dark'
                ? 'linear-gradient(135deg, #020617 0%, #071426 50%, #111339 100%)'
                : 'linear-gradient(135deg, #effcff 0%, #eef4ff 52%, #f4efff 100%)',
              borderRight: '1px solid rgba(34, 211, 238, 0.2)',
            }
          }}
        >
          {/* Drawer Header */}
          <div className="p-4 border-b border-cyan-400/15 bg-slate-950/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <Link to="/" onClick={() => setIsDrawerOpen(false)} className="flex items-center space-x-2">
                <div className="relative w-12 h-12">
                  <img
                    src="/mashgen-mark-v2.png"
                    alt="MashGen"
                    className="w-full h-full object-contain drop-shadow-[0_0_12px_rgba(34,211,238,0.3)]"
                  />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 text-transparent bg-clip-text">
                  MashGen
                </span>
              </Link>
              <IconButton onClick={() => setIsDrawerOpen(false)} sx={{ color: '#0891b2' }}>
                <CloseIcon />
              </IconButton>
            </div>
          </div>

          {/* Navigation Links */}
          <List sx={{ px: 2, py: 3 }}>
            {navigation.map((item) => (
              <ListItem key={item.name} disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  component={Link}
                  to={item.href}
                  onClick={() => setIsDrawerOpen(false)}
                  sx={{
                    borderRadius: '12px',
                    background: location.pathname === item.href 
                      ? 'linear-gradient(135deg, #06b6d4 0%, #0284c7 100%)'
                      : 'transparent',
                    color: location.pathname === item.href
                      ? '#fff'
                      : theme === 'dark' ? '#cbd5e1' : '#334155',
                    fontWeight: 600,
                    py: 1.5,
                    px: 2.5,
                    '&:hover': {
                      background: location.pathname === item.href
                        ? 'linear-gradient(135deg, #0891b2 0%, #0369a1 100%)'
                        : 'rgba(6, 182, 212, 0.12)',
                      color: location.pathname === item.href ? '#fff' : '#06b6d4',
                      transform: 'translateX(8px)',
                    },
                    transition: 'all 0.3s ease',
                  }}
                >
                  <ListItemText 
                    primary={item.name}
                    primaryTypographyProps={{
                      fontSize: '1rem',
                      fontWeight: 600,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          {/* Drawer Footer */}
          <div className="mt-auto p-4 border-t border-cyan-400/15">
            <p className="text-sm text-slate-400 text-center">
              © 2026 MashGen
            </p>
          </div>
        </Drawer>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="inline-block mb-5">
                <div className="flex items-center gap-3">
                  <img
                    src="/mashgen-mark-v2.png"
                    alt="MashGen"
                    className="h-16 w-16 object-contain drop-shadow-[0_0_18px_rgba(34,211,238,0.25)]"
                  />
                  <span className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 text-transparent bg-clip-text">
                    MashGen
                  </span>
                </div>
              </Link>
              <p className="text-gray-300 mb-4">
                AI/ML projects, intelligent automation (Call AI Agents, support, SEO, digital & email marketing), model training, LLM datasets, and web & app development — built for real business outcomes.
              </p>
              {/* Set SHOW_FOOTER_SOCIALS to true to restore these links later. */}
              {SHOW_FOOTER_SOCIALS && (
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
              )}
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link to={item.href} className="text-gray-300 hover:text-blue-400 transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <p>📧 mashgen4315@gmail.com</p>
                <p>📞 +971-586871537</p>
                <p>📍 672J+W42 - Zaa'beel Second - Za'abeel - Dubai - United Arab Emirates</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2026 MashGen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
