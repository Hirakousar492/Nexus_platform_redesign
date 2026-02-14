import React, { useState, useEffect } from 'react';
import { Check, X, Eye, EyeOff, Info } from 'lucide-react';

interface PasswordStrengthMeterProps {
  password: string;
  onChange?: (password: string) => void;
  onStrengthChange?: (strength: 'weak' | 'fair' | 'good' | 'strong') => void;
}

const calculateStrength = (password: string) => {
  let strength = 0;
  
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  if (strength <= 2) return 'weak';
  if (strength <= 3) return 'fair';
  if (strength <= 4) return 'good';
  return 'strong';
};

const getStrengthConfig = (strength: string) => {
  switch (strength) {
    case 'weak':
      return { 
        color: 'text-red-600', 
        bg: 'bg-red-50', 
        border: 'border-red-200',
        fill: 'bg-red-600',
        icon: '🔴',
        message: 'Too weak - add more characters'
      };
    case 'fair':
      return { 
        color: 'text-amber-600', 
        bg: 'bg-amber-50', 
        border: 'border-amber-200',
        fill: 'bg-amber-600',
        icon: '🟡',
        message: 'Could be stronger'
      };
    case 'good':
      return { 
        color: 'text-blue-600', 
        bg: 'bg-blue-50', 
        border: 'border-blue-200',
        fill: 'bg-blue-600',
        icon: '🔵',
        message: 'Good password'
      };
    case 'strong':
      return { 
        color: 'text-emerald-600', 
        bg: 'bg-emerald-50', 
        border: 'border-emerald-200',
        fill: 'bg-emerald-600',
        icon: '🟢',
        message: 'Excellent password!'
      };
    default:
      return { 
        color: 'text-slate-600', 
        bg: 'bg-slate-50', 
        border: 'border-slate-200',
        fill: 'bg-slate-600',
        icon: '⚪',
        message: ''
      };
  }
};

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({
  password,
  onChange,
  onStrengthChange,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const strength = calculateStrength(password);
  const config = getStrengthConfig(strength);

  useEffect(() => {
    onStrengthChange?.(strength);
  }, [strength, onStrengthChange]);

  const requirements = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'At least 12 characters', met: password.length >= 12 },
    { label: 'Lowercase letters (a-z)', met: /[a-z]/.test(password) },
    { label: 'Uppercase letters (A-Z)', met: /[A-Z]/.test(password) },
    { label: 'Numbers (0-9)', met: /[0-9]/.test(password) },
    { label: 'Special characters (!@#$%)', met: /[^a-zA-Z0-9]/.test(password) },
  ];

  const strengthPercentage = 
    strength === 'weak' ? 25 :
    strength === 'fair' ? 50 :
    strength === 'good' ? 75 : 100;

  return (
    <div className="space-y-4">
      {/* Password Input */}
      <div className="relative">
        <input
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder="Enter your password"
          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-12"
        />
        <button
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {password && (
        <>
          {/* Strength Meter */}
          <div className={`p-4 rounded-xl ${config.bg} border ${config.border}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{config.icon}</span>
                <span className={`font-semibold ${config.color}`}>
                  Password Strength: {strength.charAt(0).toUpperCase() + strength.slice(1)}
                </span>
              </div>
              <span className="text-xs text-slate-500">{strengthPercentage}%</span>
            </div>

            {/* Progress Bar */}
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${config.fill} transition-all duration-500 ease-out`}
                style={{ width: `${strengthPercentage}%` }}
              />
            </div>

            <p className={`text-xs mt-2 ${config.color}`}>
              {config.message}
            </p>
          </div>

          {/* Requirements Checklist */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-sm font-medium text-slate-700 mb-3 flex items-center gap-1">
              <Info size={14} />
              Password requirements:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {requirements.map((req, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                    req.met ? 'bg-emerald-100' : 'bg-slate-200'
                  }`}>
                    {req.met ? (
                      <Check size={12} className="text-emerald-600" />
                    ) : (
                      <X size={12} className="text-slate-500" />
                    )}
                  </div>
                  <span className={`text-xs ${req.met ? 'text-slate-700' : 'text-slate-500'}`}>
                    {req.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Password Tips */}
          {strength !== 'strong' && (
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-xs text-blue-800">
                <span className="font-medium">💡 Tip:</span> Use a mix of uppercase, lowercase, numbers, and special characters for a stronger password.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};