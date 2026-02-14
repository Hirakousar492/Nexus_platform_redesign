import React, { useState, useEffect } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { 
  Lock, 
  AlertCircle, 
  CheckCircle, 
  Mail, 
  Smartphone, 
  Key,
  ArrowLeft,
  Copy,
  Download,
  ChevronRight,
  RefreshCw,
  Shield
} from 'lucide-react';

interface TwoFactorSetupProps {
  onComplete?: (method: 'email' | 'sms' | 'authenticator') => void;
  onCancel?: () => void;
}

export const TwoFactorSetup: React.FC<TwoFactorSetupProps> = ({
  onComplete,
  onCancel,
}) => {
  const [step, setStep] = useState<'method' | 'verify' | 'backup'>('method');
  const [method, setMethod] = useState<'email' | 'sms' | 'authenticator'>('email');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    if (step === 'verify' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, step]);

  const handleMethodSelect = (selectedMethod: typeof method) => {
    setMethod(selectedMethod);
    setStep('verify');
    setOtp(['', '', '', '', '', '']);
    setTimeLeft(300);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleVerifyOTP = () => {
    const otpString = otp.join('');
    if (otpString.length === 6) {
      setVerified(true);
      setTimeout(() => {
        setStep('backup');
      }, 1500);
    }
  };

  const handleComplete = () => {
    onComplete?.(method);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const methodIcons = {
    email: '✉️',
    sms: '📱',
    authenticator: '🔑'
  };

  const methodTitles = {
    email: 'Email',
    sms: 'SMS',
    authenticator: 'Authenticator App'
  };

  const methodDescriptions = {
    email: 'Receive verification codes via email',
    sms: 'Get codes via text message',
    authenticator: 'Use Google Authenticator or similar'
  };

  if (verified) {
    return (
      <Card className="p-8 text-center bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200">
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-emerald-100 rounded-full animate-ping opacity-20"></div>
          </div>
          <div className="relative w-20 h-20 mx-auto bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle size={32} className="text-emerald-600" />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Verification Successful!</h3>
        <p className="text-slate-600 mb-6">Your {methodTitles[method]} has been verified</p>
        <div className="w-16 h-1 bg-emerald-200 mx-auto rounded-full mb-6"></div>
        <button
          onClick={handleComplete}
          className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition shadow-lg font-medium"
        >
          Continue to Security
        </button>
      </Card>
    );
  }

  if (step === 'backup') {
    return (
      <Card className="p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mb-4">
            <Key size={28} className="text-amber-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Save Backup Codes</h2>
          <p className="text-sm text-slate-600">
            Store these codes in a secure place. They can be used to access your account if you lose your device.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {['ABCDE-12345', 'FGHIJ-67890', 'KLMNO-54321', 'PQRST-09876'].map((code, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center font-mono text-sm">
              {code}
            </div>
          ))}
        </div>

        <div className="flex gap-3 mb-6">
          <button className="flex-1 px-4 py-3 bg-slate-200 hover:bg-slate-300 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition">
            <Copy size={16} />
            Copy
          </button>
          <button className="flex-1 px-4 py-3 bg-slate-200 hover:bg-slate-300 rounded-xl text-sm font-medium flex items-center justify-center gap-2 transition">
            <Download size={16} />
            Download
          </button>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-2">
            <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800">
              Each code can only be used once. Keep them safe and don't share them with anyone.
            </p>
          </div>
        </div>

        <Button
          onClick={handleComplete}
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
        >
          I've Saved the Codes
        </Button>
      </Card>
    );
  }

  if (step === 'verify') {
    const otpString = otp.join('');
    return (
      <Card className="p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200 max-w-md mx-auto">
        <button
          onClick={() => setStep('method')}
          className="flex items-center gap-1 text-sm text-slate-600 hover:text-indigo-600 mb-6"
        >
          <ArrowLeft size={14} />
          Back to methods
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl">{methodIcons[method]}</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Verify Your {methodTitles[method]}</h2>
          <p className="text-sm text-slate-600">
            {method === 'email' && `We sent a 6-digit code to your email address`}
            {method === 'sms' && `We sent a 6-digit code to your phone number`}
            {method === 'authenticator' && `Enter the 6-digit code from your authenticator app`}
          </p>
        </div>

        {/* OTP Input */}
        <div className="flex justify-center gap-2 mb-6">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              className="w-12 h-14 text-center text-2xl font-bold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              maxLength={1}
            />
          ))}
        </div>

        {/* Timer */}
        <div className="flex items-center justify-center gap-2 mb-6 text-sm">
          <div className="flex items-center gap-1 text-slate-600">
            <RefreshCw size={14} className={timeLeft < 60 ? 'text-amber-600 animate-spin' : ''} />
            Code expires in <span className={`font-mono font-bold ${timeLeft < 60 ? 'text-amber-600' : ''}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        {/* Resend Link */}
        <button className="text-sm text-indigo-600 hover:text-indigo-700 mx-auto block mb-6">
          Resend code
        </button>

        <Button
          onClick={handleVerifyOTP}
          variant="primary"
          className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
          disabled={otpString.length !== 6}
        >
          Verify
        </Button>

        <button
          onClick={onCancel}
          className="w-full mt-3 px-4 py-3 text-slate-600 hover:text-slate-800 transition"
        >
          Cancel
        </button>
      </Card>
    );
  }

  return (
    <Card className="p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200">
      <div className="text-center mb-8">
        <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-4">
          <Shield size={32} className="text-indigo-700" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Enable Two-Factor Authentication</h2>
        <p className="text-sm text-slate-600">Choose how you want to receive verification codes</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {(['email', 'sms', 'authenticator'] as const).map((opt) => (
          <button
            key={opt}
            onClick={() => handleMethodSelect(opt)}
            className="group p-6 bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 rounded-xl hover:border-indigo-300 hover:shadow-lg transition-all duration-300 text-center"
          >
            <div className="text-4xl mb-3 transform group-hover:scale-110 transition">{methodIcons[opt]}</div>
            <p className="font-semibold text-slate-900 group-hover:text-indigo-700 transition">
              {methodTitles[opt]}
            </p>
            <p className="text-xs text-slate-500 mt-2">{methodDescriptions[opt]}</p>
          </button>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertCircle size={20} className="text-blue-600 flex-shrink-0" />
          <div className="text-sm text-blue-900">
            <p className="font-medium mb-1">Why enable 2FA?</p>
            <p className="text-xs text-blue-800">
              Two-factor authentication adds an extra layer of security to your account, 
              helping to prevent unauthorized access even if your password is compromised.
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onCancel}
        className="w-full px-4 py-3 text-slate-600 hover:text-slate-800 transition"
      >
        Skip for now
      </button>
    </Card>
  );
};