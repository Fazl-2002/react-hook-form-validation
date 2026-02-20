import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import './RegisterForm.css';

// تعریف طرح اعتبارسنجی با Yup
const schema = yup.object({
  fullName: yup
    .string()
    .required('🌸 Full name is required')
    .min(3, '🌸 Full name must be at least 3 characters'),
  
  email: yup
    .string()
    .required('🌸 Email is required')
    .email('🌸 Please enter a valid email address'),
  
  password: yup
    .string()
    .required('🌸 Password is required')
    .min(8, '🌸 Password must be at least 8 characters')
    .matches(/[0-9]/, '🌸 Password must contain at least 1 number'),
  
  confirmPassword: yup
    .string()
    .required('🌸 Please confirm your password')
    .oneOf([yup.ref('password')], '🌸 Passwords must match'),
  
  terms: yup
    .boolean()
    .oneOf([true], '🌸 You must accept the terms and conditions')
});

function RegisterForm() {
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onBlur'
  });

  const onSubmit = (data) => {
    console.log('🌸 Form Data:', data);
    alert('🌸 Registration Successful! Welcome to the family! 🌸');
  };

  return (
    <div className="spring-container">
      {/* توپ‌های شناور گلس */}
      <div className="floating-balls">
        <div className="ball ball-1"></div>
        <div className="ball ball-2"></div>
        <div className="ball ball-3"></div>
        <div className="ball ball-4"></div>
        <div className="ball ball-5"></div>
        <div className="ball ball-6"></div>
      </div>

      {/* هدر زیبا */}
      <header className="spring-header">
        <div className="header-content">
          <div className="logo-container">
            <span className="logo-icon">🌸</span>
            <h1>SpringBloom</h1>
          </div>
          <nav className="header-nav">
            <a href="#" className="nav-link active">Home</a>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="nav-link">Contact</a>
          </nav>
        </div>
      </header>

      {/* فرم اصلی */}
      <div className="form-wrapper">
        <div className="form-card">
          <div className="card-header">
            <h2>Create Account</h2>
            <p>Join our blooming community today! 🌸</p>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* فیلد نام کامل */}
            <div className="input-group">
              <label htmlFor="fullName">
                <span className="label-icon">👤</span>
                Full Name
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="fullName"
                  placeholder="e.g., Sakura Hanami"
                  className={errors.fullName ? 'error' : ''}
                  {...register('fullName')}
                />
                {!errors.fullName && <span className="input-emoji">🌸</span>}
              </div>
              {errors.fullName && (
                <span className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.fullName.message}
                </span>
              )}
            </div>

            {/* فیلد ایمیل */}
            <div className="input-group">
              <label htmlFor="email">
                <span className="label-icon">📧</span>
                Email Address
              </label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  placeholder="you@example.com"
                  className={errors.email ? 'error' : ''}
                  {...register('email')}
                />
                {!errors.email && <span className="input-emoji">🦋</span>}
              </div>
              {errors.email && (
                <span className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* فیلد رمز عبور */}
            <div className="input-group">
              <label htmlFor="password">
                <span className="label-icon">🔐</span>
                Password
              </label>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  className={errors.password ? 'error' : ''}
                  {...register('password')}
                />
                {!errors.password && <span className="input-emoji">✨</span>}
              </div>
              {errors.password && (
                <span className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* فیلد تأیید رمز عبور */}
            <div className="input-group">
              <label htmlFor="confirmPassword">
                <span className="label-icon">✓</span>
                Confirm Password
              </label>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="confirmPassword"
                  placeholder="••••••••"
                  className={errors.confirmPassword ? 'error' : ''}
                  {...register('confirmPassword')}
                />
                {!errors.confirmPassword && <span className="input-emoji">🌺</span>}
              </div>
              {errors.confirmPassword && (
                <span className="error-message">
                  <span className="error-icon">⚠️</span>
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            {/* چک‌باکس شرایط */}
            <div className="terms-group">
              <label className="terms-label">
                <input
                  type="checkbox"
                  {...register('terms')}
                />
                <span className="checkbox-custom"></span>
                <span className="terms-text">
                  I accept the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>
                </span>
              </label>
              {errors.terms && (
                <span className="error-message terms-error">
                  <span className="error-icon">⚠️</span>
                  {errors.terms.message}
                </span>
              )}
            </div>

            {/* دکمه ثبت‌نام */}
            <button 
              type="submit" 
              className="submit-button"
              disabled={isSubmitting}
            >
              <span className="button-text">
                {isSubmitting ? '🌸 Creating Account...' : '🌸 Start Blooming'}
              </span>
              <span className="button-icon">→</span>
            </button>
          </form>

          {/* لینک ورود */}
          <div className="login-link">
            Already have an account? <a href="#">Log in</a>
          </div>
        </div>
      </div>

      {/* فوتر زیبا */}
      <footer className="spring-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🌸 SpringBloom</h3>
            <p>Where dreams bloom like spring flowers</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-icons">
              <a href="#" className="social-icon">📘</a>
              <a href="#" className="social-icon">📸</a>
              <a href="#" className="social-icon">🐦</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>🌸 Designed with love by Farahnaz Fazl © 2026 🌸</p>
        </div>
      </footer>
    </div>
  );
}

export default RegisterForm;