import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

// Components
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { ParticlesBackground } from './components/ParticlesBackground';
import { LoadingScreen } from './components/LoadingScreen';

// Pages
import { MainHome } from './pages/MainHome';
import { BlogDetail } from './pages/BlogDetail';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <ToastProvider>
            <Router>
              <div className="relative min-h-screen text-gray-100 dark:text-gray-100">
                {/* Global Background Elements */}
                <ParticlesBackground />
                <CustomCursor />
                <ScrollProgress />
                <ScrollToTop />
                
                {/* Global Navigation Header */}
                <Navbar />

                {/* Primary Site Pages */}
                <main className="w-full">
                  <Routes>
                    <Route path="/" element={<MainHome />} />
                    <Route path="/blog/:slug" element={<BlogDetail />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/admin" element={<AdminDashboard />} />
                  </Routes>
                </main>

                {/* Site Footer */}
                <Footer />
              </div>
            </Router>
          </ToastProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
