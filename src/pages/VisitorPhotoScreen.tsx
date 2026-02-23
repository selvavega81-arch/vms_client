// ============================================================
// Visitor Photo Screen - Matching Flutter visitorPhoto_view.dart
// ============================================================

import { useRef, useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { Header, Button } from '../components';
import { useApp, useToast } from '../context/AppContext';

export function VisitorPhotoScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const toast = useToast();
  const webcamRef = useRef<Webcam>(null);
  
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(state.visitorPhoto);

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {
        setCapturedImage(imageSrc);
        dispatch({ type: 'SET_VISITOR_PHOTO', payload: imageSrc });
        setShowCamera(false);
        toast.success('Photo captured successfully!');
      }
    }
  }, [dispatch, toast]);

  const handleRetake = () => {
    setCapturedImage(null);
    dispatch({ type: 'SET_VISITOR_PHOTO', payload: null });
    setShowCamera(true);
  };

  const handleContinue = () => {
    if (!capturedImage) {
      toast.error('Please capture your photo');
      return;
    }
    navigate('/visitor-card');
  };

  const handleCancel = () => {
    navigate(-1);
  };

  const videoConstraints = {
    width: 480,
    height: 480,
    facingMode: 'user',
  };

  return (
    <div className="photo-screen">
      <Header title="Take Visitor Photo" />

      <div className="photo-container animate-fadeIn">
        {/* Note */}
        <p className="photo-note">
          Note: Please position your face in the center of the frame and ensure good lighting for a clear photo.
        </p>

        {/* Photo Capture Area */}
        {showCamera ? (
          <div style={{ position: 'relative' }}>
            <div style={{ 
              width: 200, 
              height: 200, 
              borderRadius: '50%', 
              overflow: 'hidden',
              margin: '0 auto',
              border: '4px solid var(--color-primary)'
            }}>
              <Webcam
                ref={webcamRef}
                audio={false}
                screenshotFormat="image/jpeg"
                videoConstraints={videoConstraints}
                style={{ 
                  width: 300, 
                  height: 200, 
                  objectFit: 'cover',
                  marginLeft: -50
                }}
              />
            </div>
            <button
              onClick={capture}
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: 'var(--color-secondary)',
                border: '4px solid white',
                cursor: 'pointer',
                margin: '20px auto',
                display: 'block',
                boxShadow: '0 4px 15px rgba(238, 0, 0, 0.4)',
              }}
              aria-label="Capture photo"
            >
              <CameraIcon />
            </button>
          </div>
        ) : capturedImage ? (
          <div style={{ textAlign: 'center' }}>
            <div 
              className="photo-capture-area has-photo"
              onClick={handleRetake}
              style={{ 
                width: 150, 
                height: 150, 
                margin: '0 auto',
                cursor: 'pointer',
                position: 'relative',
              }}
            >
              <img 
                src={capturedImage} 
                alt="Captured" 
                style={{ borderRadius: '50%' }}
              />
              <div 
                className="photo-edit-btn"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                }}
              >
                <CameraIcon size={20} color="#333" />
              </div>
            </div>
            <p className="photo-success-text" style={{ marginTop: 12 }}>
              ✓ Your image is successfully captured
            </p>
          </div>
        ) : (
          <div 
            className="photo-capture-area"
            onClick={() => setShowCamera(true)}
            style={{ cursor: 'pointer' }}
          >
            <CameraIcon size={48} color="white" />
          </div>
        )}

        {!showCamera && !capturedImage && (
          <p className="photo-prompt-text" style={{ marginTop: 12 }}>
            Click to capture your image
          </p>
        )}

        {/* Illustration */}
        <div style={{ marginTop: 30, textAlign: 'center' }}>
          <PhotoIllustration />
        </div>

        {/* Action Buttons */}
        <div className="form-actions" style={{ marginTop: 30 }}>
          <Button
            text="Cancel"
            onClick={handleCancel}
            color="grey"
          />
          <Button
            text="Continue"
            onClick={handleContinue}
            color="primary"
          />
        </div>
      </div>
    </div>
  );
}

function CameraIcon({ size = 24, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 15.2c1.77 0 3.2-1.43 3.2-3.2S13.77 8.8 12 8.8 8.8 10.23 8.8 12s1.43 3.2 3.2 3.2zM9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
    </svg>
  );
}

function PhotoIllustration() {
  return (
    <svg width="200" height="150" viewBox="0 0 200 150">
      {/* Person silhouette */}
      <circle cx="100" cy="50" r="30" fill="#E0E0E0" />
      <ellipse cx="100" cy="120" rx="45" ry="30" fill="#E0E0E0" />
      
      {/* Camera frame */}
      <rect 
        x="30" y="10" 
        width="140" height="130" 
        rx="10" 
        stroke="#1D3557" 
        strokeWidth="3" 
        fill="none" 
        strokeDasharray="10,5"
      />
      
      {/* Focus corners */}
      <path d="M35 30 V15 H50" stroke="#EE0000" strokeWidth="3" fill="none" />
      <path d="M165 30 V15 H150" stroke="#EE0000" strokeWidth="3" fill="none" />
      <path d="M35 120 V135 H50" stroke="#EE0000" strokeWidth="3" fill="none" />
      <path d="M165 120 V135 H150" stroke="#EE0000" strokeWidth="3" fill="none" />
    </svg>
  );
}

export default VisitorPhotoScreen;
