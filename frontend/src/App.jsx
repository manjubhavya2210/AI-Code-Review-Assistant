import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import DashboardPage from './pages/DashboardPage';
import NewReviewPage from './pages/NewReviewPage';
import ReviewHistoryPage from './pages/ReviewHistoryPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

// Sub-wrapper to sync database settings (theme, accent color) with context/DOM
const ThemeSyncWrapper = ({ children }) => {
  const { user } = useAuth();
  const { setTheme } = useTheme();

  useEffect(() => {
    if (user) {
      if (user.theme) {
        setTheme(user.theme);
      }
      if (user.accentColor) {
        document.documentElement.style.setProperty('--brand-primary', user.accentColor);
        document.documentElement.style.setProperty('--brand-secondary', user.accentColor + 'cc');
      }
    } else {
      document.documentElement.style.setProperty('--brand-primary', '#3B82F6');
      document.documentElement.style.setProperty('--brand-secondary', '#6366F1');
    }
  }, [user, setTheme]);

  return children;
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ThemeSyncWrapper>
          <Router>
            {/* Toast Notification Container */}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  background: '#1E293B',
                  color: '#F8FAFC',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  fontSize: '14px',
                  fontWeight: '500',
                },
              }}
            />

            <Routes>
              {/* Public Routes with Sticky Header */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<LandingPage />} />
              </Route>

              {/* Standalone Auth Pages */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* Protected Dashboard Routes */}
              <Route element={<ProtectedRoute />}>
                <Route element={<DashboardLayout />}>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/new-review" element={<NewReviewPage />} />
                  <Route path="/history" element={<ReviewHistoryPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                </Route>
              </Route>

              {/* 404 Catch All */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Router>
        </ThemeSyncWrapper>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
