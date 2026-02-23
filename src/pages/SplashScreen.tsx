// ============================================================
// Splash Screen - Matching Flutter splash_view.dart
// ============================================================

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export function SplashScreen() {
  const navigate = useNavigate();
  const { state } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (state.walkthroughCompleted) {
        navigate('/checkin', { replace: true });
      } else {
        navigate('/walkthrough', { replace: true });
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate, state.walkthroughCompleted]);

  return (
    <div className="splash-screen">
      <div className="splash-logo animate-pulse">
        <svg 
          width="120" 
          height="120" 
          viewBox="0 0 120 120" 
          fill="none"
        >
          {/* VMS Logo */}
          <circle cx="60" cy="60" r="55" stroke="white" strokeWidth="4" fill="none" />
          <path
            d="M35 45 L50 75 L65 45"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M55 45 L70 75 L85 45"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
      <h1 className="splash-title animate-fadeIn">
        Visitor Management<br />System
      </h1>
      <p className="splash-subtitle animate-fadeIn">
        Secure • Simple • Seamless
      </p>
      <div className="splash-loader">
        <div className="spinner spinner-white" style={{ width: 32, height: 32 }} />
      </div>
    </div>
  );
}

export default SplashScreen;
