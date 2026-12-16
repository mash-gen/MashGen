import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import { AuthProvider } from './context/AuthContext'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import TalentAuth from './pages/TalentAuth'
import ClientAuth from './pages/ClientAuth'
import TalentDashboard from './pages/TalentDashboard'
import ClientDashboard from './pages/ClientDashboard'
import MashLabs from './pages/MashLabs'
import ResetPassword from './pages/ResetPassword'

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Dedicated Full-Screen Dashboards */}
          <Route path="/mashlabs" element={<MashLabs />} />
          <Route path="/talent/dashboard" element={<TalentDashboard />} />
          <Route path="/client/dashboard" element={<ClientDashboard />} />

          {/* Marketing & Auth Pages with Shared Header/Footer */}
          <Route
            path="/*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/talent/login" element={<TalentAuth initialMode="login" />} />
                  <Route path="/talent/signup" element={<TalentAuth initialMode="signup" />} />
                  <Route path="/reset-password" element={<ResetPassword />} />
                  <Route path="/client" element={<ClientAuth />} />
                  <Route path="/client/login" element={<ClientAuth />} />
                  <Route path="/client/signup" element={<ClientAuth />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
