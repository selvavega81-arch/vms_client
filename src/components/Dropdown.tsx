// ============================================================
// Dropdown Component - Matching Flutter DropdownButtonFormField
// ============================================================

import { useState, useRef, useEffect } from 'react';

interface DropdownOption {
  value: number | string;
  label: string;
}

interface DropdownProps {
  label?: string;
  placeholder?: string;
  options: DropdownOption[];
  value: number | string | null;
  onChange: (value: number | string, label: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
}

export function Dropdown({
  label,
  placeholder = 'Select an option',
  options,
  value,
  onChange,
  error,
  required,
  disabled,
  loading,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: DropdownOption) => {
    onChange(option.value, option.label);
    setIsOpen(false);
  };

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <div className="dropdown" ref={dropdownRef}>
        <button
          type="button"
          className={`dropdown-trigger ${isOpen ? 'open' : ''} ${error ? 'error' : ''}`}
          onClick={() => !disabled && !loading && setIsOpen(!isOpen)}
          disabled={disabled || loading}
        >
          <span className={selectedOption ? '' : 'placeholder'}>
            {loading ? 'Loading...' : (selectedOption?.label || placeholder)}
          </span>
          <svg 
            className="dropdown-icon" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {isOpen && options.length > 0 && (
          <div className="dropdown-menu">
            {options.map((option) => (
              <div
                key={option.value}
                className={`dropdown-item ${option.value === value ? 'selected' : ''}`}
                onClick={() => handleSelect(option)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}

export default Dropdown;
