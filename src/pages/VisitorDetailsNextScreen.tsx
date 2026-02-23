// ============================================================
// Visitor Details Next Screen - Matching Flutter visitorDetailNext_view.dart
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header, Input, Dropdown, Button } from '../components';
import { useApp, useToast } from '../context/AppContext';
import { 
  useDepartments, 
  useDesignations, 
  useEmployees, 
  usePurposes 
} from '../hooks/useApi';

export function VisitorDetailsNextScreen() {
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const toast = useToast();
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { visitorDetailNextData } = state;
  const companyId = state.selectedCompanyId;

  // Fetch cascading dropdown data
  const { departments, loading: deptLoading } = useDepartments(companyId);
  const { designations, loading: desigLoading } = useDesignations(visitorDetailNextData.departmentId);
  const { employees, loading: empLoading } = useEmployees(visitorDetailNextData.designationId);
  const { purposes, loading: purposeLoading } = usePurposes();

  const updateField = (field: string, value: string | number | null) => {
    dispatch({
      type: 'SET_VISITOR_DETAIL_NEXT_DATA',
      payload: { [field]: value },
    });
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!visitorDetailNextData.departmentId) {
      newErrors.department = 'Please select a department';
    }
    if (!visitorDetailNextData.designationId) {
      newErrors.designation = 'Please select a designation';
    }
    if (!visitorDetailNextData.employeeId) {
      newErrors.employee = 'Please select who to meet';
    }
    if (!visitorDetailNextData.purposeId) {
      newErrors.purpose = 'Please select purpose of visit';
    }
    if (!visitorDetailNextData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (!validateForm()) {
      toast.error('Please fill all required fields');
      return;
    }
    navigate('/visitor-photo');
  };

  const handleCancel = () => {
    navigate(-1);
  };

  // Handle cascading reset
  const handleDepartmentChange = (val: number, label: string) => {
    updateField('departmentId', val);
    updateField('departmentName', label);
    // Reset dependent fields
    updateField('designationId', null);
    updateField('designationName', '');
    updateField('employeeId', null);
    updateField('employeeName', '');
  };

  const handleDesignationChange = (val: number, label: string) => {
    updateField('designationId', val);
    updateField('designationName', label);
    // Reset dependent fields
    updateField('employeeId', null);
    updateField('employeeName', '');
  };

  // Options
  const departmentOptions = departments.map(d => ({
    value: d.department_id,
    label: d.dept_name,
  }));

  const designationOptions = designations.map(d => ({
    value: d.designation_id,
    label: d.designation_name,
  }));

  const employeeOptions = employees.map(e => ({
    value: e.emp_id,
    label: e.emp_name || `${e.first_name} ${e.last_name}`,
  }));

  const purposeOptions = purposes.map(p => ({
    value: p.purpose_id,
    label: p.purpose,
  }));

  return (
    <div className="form-screen">
      <Header title="Visitor Information" />

      <div className="form-container animate-fadeIn">
        <p className="form-subtitle">
          Please provide additional details about your visit
        </p>

        {/* Department */}
        <Dropdown
          label="Department"
          placeholder="Select department"
          options={departmentOptions}
          value={visitorDetailNextData.departmentId}
          onChange={(val, label) => handleDepartmentChange(val as number, label)}
          error={errors.department}
          required
          loading={deptLoading}
          disabled={!companyId}
        />

        {/* Designation */}
        <Dropdown
          label="Designation"
          placeholder="Select designation"
          options={designationOptions}
          value={visitorDetailNextData.designationId}
          onChange={(val, label) => handleDesignationChange(val as number, label)}
          error={errors.designation}
          required
          loading={desigLoading}
          disabled={!visitorDetailNextData.departmentId}
        />

        {/* Whom to Meet */}
        <Dropdown
          label="Whom to Meet"
          placeholder="Select employee"
          options={employeeOptions}
          value={visitorDetailNextData.employeeId}
          onChange={(val, label) => {
            updateField('employeeId', val as number);
            updateField('employeeName', label);
          }}
          error={errors.employee}
          required
          loading={empLoading}
          disabled={!visitorDetailNextData.designationId}
        />

        {/* Aadhaar Number (Optional) */}
        <Input
          label="Aadhaar Number"
          placeholder="Enter 12-digit Aadhaar number (optional)"
          value={visitorDetailNextData.aadhaarNo}
          onChange={(val) => updateField('aadhaarNo', val)}
          maxLength={12}
        />

        {/* Purpose */}
        <Dropdown
          label="Purpose of Visit"
          placeholder="Select purpose"
          options={purposeOptions}
          value={visitorDetailNextData.purposeId}
          onChange={(val, label) => {
            updateField('purposeId', val as number);
            updateField('purposeName', label);
          }}
          error={errors.purpose}
          required
          loading={purposeLoading}
        />

        {/* Address */}
        <div className="form-group">
          <label className="form-label">
            Address <span className="required">*</span>
          </label>
          <textarea
            className={`form-input form-textarea ${errors.address ? 'error' : ''}`}
            placeholder="Enter your address"
            value={visitorDetailNextData.address}
            onChange={(e) => updateField('address', e.target.value)}
            rows={3}
          />
          {errors.address && <span className="form-error">{errors.address}</span>}
        </div>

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

export default VisitorDetailsNextScreen;
