// ============================================================
// Check-In Screen (Home) - Matching Flutter checkIn_view.dart
// ============================================================

import { Link } from 'react-router-dom';

export function CheckInScreen() {
  return (
    <div className="checkin-screen" style={{ backgroundImage: 'url(/assets/checkIn_bg.svg)' }}>
      {/* Background overlay */}
      <div className="checkin-overlay" />

      {/* Content */}
      <div className="checkin-content">
        {/* Header */}
        <div className="checkin-header">
          <h1 className="checkin-title animate-slideUp">
            Welcome To<br />
            <strong style={{ fontSize: '1.3em' }}>Visitor Management System</strong>
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="checkin-buttons animate-fadeIn">
          {/* Register Button */}
          <Link to="/visitor-details" className="checkin-btn">
            <CheckInIcon />
            <span className="checkin-btn-text">Register</span>
          </Link>

          {/* Preregister Button */}
          <Link to="/appointment" className="checkin-btn">
            <AppointmentIcon />
            <span className="checkin-btn-text">Preregister</span>
          </Link>

          {/* Scan QR Button - Requires Security Login */}
          <Link to="/security-login" className="checkin-btn">
            <QrScanIcon />
            <span className="checkin-btn-text">Scan QR</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Icons
function CheckInIcon() {
  return (
    <svg className="checkin-btn-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-8v2h8v14z" />
    </svg>
  );
}

function AppointmentIcon() {
  return (
    <svg className="checkin-btn-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM9 10H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z" />
    </svg>
  );
}

function QrScanIcon() {
  return (
    <svg className="checkin-btn-icon" viewBox="0 0 24 24" fill="currentColor">
      <path d="M9 7H7v2h2V7zm0 4H7v2h2v-2zm0 4H7v2h2v-2zm4-8h-2v2h2V7zm0 4h-2v2h2v-2zm0 4h-2v2h2v-2zm4-8h-2v2h2V7zm0 4h-2v2h2v-2zm0 4h-2v2h2v-2zM3 3v6h2V5h4V3H3zm18 0h-6v2h4v4h2V3zM3 21h6v-2H5v-4H3v6zm18-6h-2v4h-4v2h6v-6z" />
    </svg>
  );
}

export default CheckInScreen;
