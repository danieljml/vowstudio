import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/common/Header/Header';
import ProtectedRoute from './components/common/ProtectedRoute/ProtectedRoute';
import Toast from './components/common/Toast/Toast';
import LandingPage from './pages/LandingPage';
import ExplorePage from './pages/ExplorePage';
import AuthPage from './pages/AuthPage';
import EditorPage from './pages/EditorPage';
import DashboardPage from './pages/DashboardPage';
import CheckoutPage from './pages/CheckoutPage';
import PublicInvitationPage from './pages/PublicInvitationPage';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111827] antialiased">
      <Routes>
        {/* Vista pública sin cabecera del editor */}
        <Route path="/boda/:slug" element={<PublicInvitationPage />} />

        {/* Vistas SaaS con navegación superior compartida */}
        <Route
          path="*"
          element={
            <>
              <Header />
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/explorar" element={<ExplorePage />} />
                <Route path="/login" element={<AuthPage initialMode="login" />} />
                <Route path="/register" element={<AuthPage initialMode="register" />} />
                <Route
                  path="/editor"
                  element={
                    <ProtectedRoute>
                      <EditorPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </>
          }
        />
      </Routes>
      <Toast />
    </div>
  );
}