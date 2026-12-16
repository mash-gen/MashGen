import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'

const Layout = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState(() => window.localStorage.getItem('mashgen-theme-v2') || 'light')
  const location = useLocation()
  const { user } = useAuth()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('mashgen-theme-v2', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  const navigation = [
    { name: 'Datasets', href: '/#datasets' },
    { name: 'Evaluations', href: '/#evaluations' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <div className="surface-canvas min-h-screen bg-white text-zinc-950 flex flex-col">
      {/* Header */}
      <header className="surface-header sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200 hairline">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-4">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <Logo />
              <span className="ink-primary text-base font-semibold tracking-tight text-zinc-950">
                MashGen
              </span>
            </Link>

            {/* Center Links */}
            <div className="hidden md:flex items-center gap-1">
              {navigation.map((item) => {
                const isHash = item.href.startsWith('/#')
                const active = !isHash && location.pathname === item.href
                const cls = `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'ink-primary text-zinc-950 bg-zinc-100'
                    : 'ink-secondary text-zinc-600 hover:text-zinc-950'
                }`
                return isHash ? (
                  <a key={item.name} href={item.href} className={cls}>
                    {item.name}
                  </a>
                ) : (
                  <Link key={item.name} to={item.href} className={cls}>
                    {item.name}
                  </Link>
                )
              })}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="btn-secondary-outline h-9 w-9 inline-flex items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50 transition-colors"
              >
                {theme === 'dark' ? (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="4" />
                    <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
                  </svg>
                )}
              </button>

              {user ? (
                <Link
                  to={user.role === 'client' ? '/client/dashboard' : '/talent/dashboard'}
                  className="btn-primary-solid rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
                >
                  Open {user.role === 'client' ? 'Client' : 'Talent'} Console
                </Link>
              ) : (
                <>
                  <Link
                    to="/talent/login"
                    className="btn-secondary-outline rounded-md border border-zinc-300 bg-white px-3.5 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors"
                  >
                    Talent Portal
                  </Link>
                  <Link
                    to="/client/login"
                    className="btn-primary-solid rounded-md bg-zinc-950 px-3.5 py-2 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
                  >
                    Client Portal
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="btn-secondary-outline h-9 w-9 inline-flex items-center justify-center rounded-md border border-zinc-200 text-zinc-700"
              >
                {theme === 'dark' ? '☀' : '☾'}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Open menu"
                className="btn-secondary-outline h-9 px-3 inline-flex items-center justify-center rounded-md border border-zinc-200 text-sm font-medium text-zinc-800"
              >
                {mobileOpen ? 'Close' : 'Menu'}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <div className="md:hidden py-4 border-t border-zinc-200 hairline space-y-3">
              <div className="flex flex-col space-y-1">
                {navigation.map((item) =>
                  item.href.startsWith('/#') ? (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="ink-secondary px-2 py-2 text-sm font-medium text-zinc-700"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="ink-secondary px-2 py-2 text-sm font-medium text-zinc-700"
                    >
                      {item.name}
                    </Link>
                  )
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-200 hairline">
                <Link
                  to="/talent/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-secondary-outline text-center rounded-md border border-zinc-300 py-2 text-sm font-medium text-zinc-900"
                >
                  Talent Portal
                </Link>
                <Link
                  to="/client/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary-solid text-center rounded-md bg-zinc-950 py-2 text-sm font-medium text-white"
                >
                  Client Portal
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="surface-subtle bg-zinc-50 border-t border-zinc-200 hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
                <Logo />
                <span className="ink-primary text-base font-semibold tracking-tight text-zinc-950">
                  MashGen
                </span>
              </Link>
              <p className="ink-secondary text-sm text-zinc-600 leading-relaxed max-w-sm">
                Post-training datasets, private model evaluations, and reinforcement learning environments built by vetted engineers and domain specialists.
              </p>
            </div>

            <div className="md:col-span-2">
              <h4 className="ink-primary text-xs font-semibold uppercase tracking-wider text-zinc-950 mb-3.5">
                Portals
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/client/login" className="ink-secondary text-zinc-600 hover:text-zinc-950">
                    Client Login
                  </Link>
                </li>
                <li>
                  <Link to="/client/signup" className="ink-secondary text-zinc-600 hover:text-zinc-950">
                    Request Samples
                  </Link>
                </li>
                <li>
                  <Link to="/talent/login" className="ink-secondary text-zinc-600 hover:text-zinc-950">
                    Talent Login
                  </Link>
                </li>
                <li>
                  <Link to="/talent/signup" className="ink-secondary text-zinc-600 hover:text-zinc-950">
                    Apply as Expert
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="ink-primary text-xs font-semibold uppercase tracking-wider text-zinc-950 mb-3.5">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/services" className="ink-secondary text-zinc-600 hover:text-zinc-950">
                    Capabilities
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="ink-secondary text-zinc-600 hover:text-zinc-950">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="ink-secondary text-zinc-600 hover:text-zinc-950">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="ink-primary text-xs font-semibold uppercase tracking-wider text-zinc-950 mb-3.5">
                Contact
              </h4>
              <ul className="space-y-2 text-sm ink-secondary text-zinc-600">
                <li>mashgen4315@gmail.com</li>
                <li>Zaa&apos;beel Second, Dubai, UAE</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-zinc-200 hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ink-muted text-zinc-500">
            <p>© 2026 MashGen. All rights reserved.</p>
            <p>Strict NDA · Zero Data Reuse · Contamination-Free Evaluations</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
