import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Card } from '../components/ui';
import { useAuth } from '../contexts/AuthContext';
import type { LoginCredentials } from '../types';

const Login: React.FC = () => {
  const { login, loading, error, isAuthenticated } = useAuth();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    studentId: 'UISVM1074',
    password: 'password123',
    rememberMe: false,
  });
  const [formErrors, setFormErrors] = useState<{
    studentId?: string;
    password?: string;
  }>({});

  // Redirect to dashboard if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const validateForm = (): boolean => {
    const errors: typeof formErrors = {};

    if (!credentials.studentId.trim()) {
      errors.studentId = 'Student ID is required';
    } else if (!/^[A-Z]{2,6}\d{4,6}$/i.test(credentials.studentId)) {
      errors.studentId = 'Invalid Student ID format (e.g., UISVM1074)';
    }

    if (!credentials.password.trim()) {
      errors.password = 'Password is required';
    } else if (credentials.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      await login(credentials);
    } catch (err) {
      // Error is handled by the AuthContext
      console.error('Login error:', err);
    }
  };

  const handleInputChange = (field: keyof LoginCredentials) => (value: string | boolean) => {
    setCredentials(prev => ({
      ...prev,
      [field]: value,
    }));
    
    // Clear field error when user starts typing
    if (formErrors[field as keyof typeof formErrors]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#5FAE45] flex items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-sm sm:max-w-md lg:max-w-lg">
        <Card className="shadow-2xl px-6 sm:px-8 lg:px-10 py-6 sm:py-8">
          {/* EZZY Logo */}
          <div className="text-center mb-2">
            <div className="mx-auto h-24 w-24 sm:h-28 sm:w-28 mb-1">
              <img
                src="/images/fcat-logo.png"
                alt="EZZY Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback to text logo if image fails to load
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="hidden mx-auto h-24 w-24 sm:h-28 sm:w-28 bg-gradient-to-br from-[#5FAE45] to-[#4d8f37] rounded-full flex items-center justify-center shadow-lg">
                <div className="bg-white rounded-full p-2 sm:p-3">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#5FAE45] to-[#4d8f37] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-base sm:text-xl">EZZY</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-3">
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 mb-0">EZZY International Open University</h2>
            <p className="text-sm font-semibold text-[#5FAE45] mt-1 mb-1">
              Your Future... Our Mission
            </p>
            <p className="text-xs text-gray-600">
              Enter your student credentials to access your portal
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-4 sm:mb-6">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-900 mb-2">
                Student ID
              </label>
              <input
                type="text"
                placeholder="UI5VM1074"
                value={credentials.studentId}
                onChange={(e) => handleInputChange('studentId')(e.target.value)}
                disabled={loading}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#FAFAFA] text-gray-900 text-sm font-semibold border-[0.5px] border-[#E2E8F0] rounded-lg placeholder:text-gray-500 focus:ring-1 focus:ring-[#5FAE45] focus:border-[#5FAE45] outline-none transition-colors"
              />
              {formErrors.studentId && (
                <p className="text-red-600 text-sm mt-1">{formErrors.studentId}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-900 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter Password"
                value={credentials.password}
                onChange={(e) => handleInputChange('password')(e.target.value)}
                disabled={loading}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-[#FAFAFA] text-gray-900 text-sm border-[0.5px] border-[#E2E8F0] rounded-lg placeholder:text-gray-500 focus:ring-1 focus:ring-[#5FAE45] focus:border-[#5FAE45] outline-none transition-colors"
              />
              {formErrors.password && (
                <p className="text-red-600 text-sm mt-1">{formErrors.password}</p>
              )}
            </div>

            <div className="flex items-center justify-between -mt-2 sm:-mt-3">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={credentials.rememberMe}
                  onChange={(e) => handleInputChange('rememberMe')(e.target.checked)}
                  disabled={loading}
                  className="h-4 w-4 accent-[#5FAE45] bg-[#FAFAFA] border-[#E2E8F0] rounded focus:ring-2 focus:ring-[#5FAE45] focus:ring-offset-0 transition-colors"
                />
                <label htmlFor="remember-me" className="ml-2 block text-xs font-semibold text-black">
                  Remember me
                </label>
              </div>

              <button
                type="button"
                className="text-xs font-semibold text-black hover:text-gray-900 focus:outline-none"
                disabled={loading}
              >
                Forgot Password
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#5FAE45] text-white py-2.5 sm:py-3 px-4 rounded-lg font-medium text-sm hover:bg-[#4d8f37] focus:outline-none focus:ring-2 focus:ring-[#5FAE45] focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;