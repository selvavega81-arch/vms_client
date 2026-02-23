// ============================================================
// Visitor Details Form - Matching Flutter visitorDetail_view.dart
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, Input, Dropdown, Button } from '../components';
import { useApp, useToast } from '../context/AppContext';
import { useCompanies, useOtp } from '../hooks/useApi';

export function VisitorDetailsScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const toast = useToast();
  const { companies, loading: companiesLoading } = useCompanies();
  const { sendOtp, loading: otpLoading } = useOtp();
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { visitorData } = state;

  const updateField = (field: string, value: string | number | null) => {
    dispatch({
      type: 'SET_VISITOR_DATA',
      payload: { [field]: value },
    });
    // Clear error when field is updated
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!visitorData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!visitorData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!visitorData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(visitorData.phone)) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!visitorData.gender) {
      newErrors.gender = 'Please select gender';
    }
    if (visitorData.email && !/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(visitorData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!visitorData.companyId) {
      newErrors.company = 'Please select a company';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendOtp = async () => {
    if (!visitorData.phone || !/^\d{10}$/.test(visitorData.phone)) {
      toast.error('Enter a valid 10-digit phone number');
      return;
    }
    
    const success = await sendOtp(visitorData.phone);
    if (success) {
      navigate('/otp-verification');
    }
  };

  const handleContinue = () => {
    if (!validateForm()) {
      toast.error('Please fill all required fields');
      return;
    }
    
    if (!state.isPhoneVerified) {
      toast.error('Please verify your phone number');
      return;
    }
    
    navigate('/visitor-details-next');
  };

  const handleCancel = () => {
    dispatch({ type: 'RESET_VISITOR_FORM' });
    navigate('/checkin');
  };

  const companyOptions = companies.map(c => ({
    value: c.company_id,
    label: c.company_name,
  }));

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div className="form-screen">
      <Header title="Visitor Details" />

      <div className="form-container animate-fadeIn">
        <p className="form-subtitle">
          Please enter your details to check in
        </p>

        {/* First Name */}
        <Input
          label="First Name"
          placeholder="Enter first name"
          value={visitorData.firstName}
          onChange={(val) => updateField('firstName', val)}
          error={errors.firstName}
          required
        />

        {/* Last Name */}
        <Input
          label="Last Name"
          placeholder="Enter last name"
          value={visitorData.lastName}
          onChange={(val) => updateField('lastName', val)}
          error={errors.lastName}
          required
        />

        {/* Phone Number with OTP */}
        <div className="form-group">
          <label className="form-label">
            Phone Number <span className="required">*</span>
          </label>
          <div className="input-wrapper" style={{ gap: 8 }}>
            <input
              type="tel"
              className={`form-input ${errors.phone ? 'error' : ''}`}
              placeholder="Enter 10-digit phone number"
              value={visitorData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              maxLength={10}
              style={{ flex: 1 }}
              readOnly={state.isPhoneVerified}
            />
            {state.isPhoneVerified ? (
              <span className="input-suffix">
                <svg className="verified-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
              </span>
            ) : (
              <Button
                text={otpLoading ? 'Sending...' : 'Send OTP'}
                onClick={handleSendOtp}
                size="sm"
                disabled={otpLoading || !visitorData.phone}
              />
            )}
          </div>
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        {/* Gender */}
        <Dropdown
          label="Gender"
          placeholder="Select gender"
          options={genderOptions}
          value={visitorData.gender}
          onChange={(val) => updateField('gender', val as string)}
          error={errors.gender}
          required
        />

        {/* Email (Optional) */}
        <Input
          label="Email"
          placeholder="Enter email (optional)"
          type="email"
          value={visitorData.email}
          onChange={(val) => updateField('email', val)}
          error={errors.email}
        />

        {/* Company */}
        <Dropdown
          label="Company"
          placeholder="Select company"
          options={companyOptions}
          value={visitorData.companyId}
          onChange={(val, label) => {
            updateField('companyId', val as number);
            updateField('companyName', label);
            dispatch({ type: 'SET_SELECTED_COMPANY_ID', payload: val as number });
          }}
          error={errors.company}
          required
          loading={companiesLoading}
        />

        {/* Action Buttons */}
        <div className="form-actions">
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

export default VisitorDetailsScreen;
