import React, { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { PasswordStrengthMeter } from '../../components/security/PasswordStrengthMeter';
import { TwoFactorSetup } from '../../components/security/TwoFactorSetup';
import { 
  Shield, 
  Lock, 
  Key, 
  AlertCircle, 
  CheckCircle,
  Smartphone,
  Laptop,
  Globe,
  Clock,
  LogOut,
  Eye,
  EyeOff,
  Mail,
  Bell,
  ShieldCheck,
  Fingerprint,
  History,
  Download,
  Copy,
  RefreshCw,
  MoreVertical,
  ChevronRight,
  X
} from 'lucide-react';

export const SecurityPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState<'weak' | 'fair' | 'good' | 'strong'>('weak');
  const [show2FASetup, setShow2FASetup] = useState(false);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showBackupCodes, setShowBackupCodes] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [sessions, setSessions] = useState([
    {
      id: '1',
      device: 'MacBook Pro',
      browser: 'Chrome on macOS',
      location: 'San Francisco, CA',
      ip: '192.168.1.1',
      lastActive: '2 minutes ago',
      current: true,
      icon: '💻',
    },
    {
      id: '2',
      device: 'iPhone 14',
      browser: 'Safari',
      location: 'San Francisco, CA',
      ip: '192.168.1.2',
      lastActive: '1 day ago',
      current: false,
      icon: '📱',
    },
    {
      id: '3',
      device: 'Windows PC',
      browser: 'Firefox',
      location: 'New York, NY',
      ip: '192.168.1.3',
      lastActive: '1 week ago',
      current: false,
      icon: '🖥️',
    },
  ]);

  const [recentActivity] = useState([
    { id: '1', action: 'Password changed', location: 'San Francisco, CA', device: 'MacBook Pro', time: '2 days ago', status: 'success' },
    { id: '2', action: 'New login', location: 'San Francisco, CA', device: 'iPhone 14', time: '1 week ago', status: 'success' },
    { id: '3', action: 'Failed login attempt', location: 'Unknown', device: 'Unknown', time: '2 weeks ago', status: 'failed' },
    { id: '4', action: '2FA enabled', location: 'San Francisco, CA', device: 'MacBook Pro', time: '1 month ago', status: 'success' },
  ]);

  const [backupCodes] = useState([
    'ABCDE-12345', 'FGHIJ-67890', 'KLMNO-54321', 'PQRST-09876',
    'UVWXY-13579', 'ZABCD-24680', 'EFGHI-97531', 'JKLMN-86420'
  ]);

  const handleChangePassword = () => {
    if (passwordStrength === 'strong') {
      alert('Password changed successfully!');
      setPassword('');
    } else {
      alert('Please use a stronger password');
    }
  };

  const handleLogoutSession = (sessionId: string) => {
    setSessions(sessions.filter((s) => s.id !== sessionId));
  };

  const handleEnable2FA = (method: string) => {
    setTwoFAEnabled(true);
    setShow2FASetup(false);
  };

  const copyBackupCodes = () => {
    navigator.clipboard.writeText(backupCodes.join('\n'));
    alert('Backup codes copied to clipboard!');
  };

  const downloadBackupCodes = () => {
    const blob = new Blob([backupCodes.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'backup-codes.txt';
    a.click();
  };

  const securityScore = twoFAEnabled && passwordStrength === 'strong' ? 95 : 
                        twoFAEnabled || passwordStrength === 'strong' ? 75 : 50;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-indigo-50/30 p-6">
      
      {/* Hero Section - Matching other modules */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-950 shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-grid-16"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl"></div>
                <div className="relative w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl">
                  <Shield size={36} className="text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                  Security Settings
                </h1>
                <div className="flex items-center gap-4 text-indigo-200">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="font-medium">Security Score: {securityScore}%</span>
                  </span>
                  <span className="w-1 h-1 bg-indigo-400/50 rounded-full"></span>
                  <span className="flex items-center gap-2">
                    <History size={14} className="text-indigo-300" />
                    <span className="font-medium">Last login: 2 min ago</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Security Score Card */}
      <div className="mb-8">
        <Card className="p-6 bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <ShieldCheck size={28} />
              <h2 className="text-xl font-bold">Security Overview</h2>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">{securityScore}%</p>
              <p className="text-sm text-indigo-200">Security Score</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="bg-white/10 backdrop-blur rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Lock size={14} className="text-indigo-200" />
                <p className="text-xs text-indigo-200">Password</p>
              </div>
              <p className="font-semibold">{passwordStrength === 'strong' ? '✓ Strong' : '⚠️ Weak'}</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Key size={14} className="text-indigo-200" />
                <p className="text-xs text-indigo-200">2FA</p>
              </div>
              <p className="font-semibold">{twoFAEnabled ? '✓ Enabled' : '✗ Disabled'}</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Smartphone size={14} className="text-indigo-200" />
                <p className="text-xs text-indigo-200">Devices</p>
              </div>
              <p className="font-semibold">{sessions.length} Active</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Password Management */}
        <Card className="p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200 hover:shadow-2xl transition">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
                <Lock size={20} className="text-indigo-700" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Password</h2>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              passwordStrength === 'strong' ? 'bg-emerald-100 text-emerald-800' :
              passwordStrength === 'good' ? 'bg-blue-100 text-blue-800' :
              passwordStrength === 'fair' ? 'bg-amber-100 text-amber-800' :
              'bg-red-100 text-red-800'
            }`}>
              {passwordStrength.charAt(0).toUpperCase() + passwordStrength.slice(1)}
            </span>
          </div>

          <div className="relative mb-4">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-12"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <PasswordStrengthMeter
            password={password}
            onChange={setPassword}
            onStrengthChange={setPasswordStrength}
          />

          <Button
            onClick={handleChangePassword}
            variant="primary"
            className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            disabled={passwordStrength !== 'strong' || !password}
          >
            Update Password
          </Button>

          <p className="text-xs text-slate-500 mt-3 text-center">
            Last changed: 2 months ago
          </p>
        </Card>

        {/* Two-Factor Authentication */}
        <Card className="p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200 hover:shadow-2xl transition">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center">
                <Key size={20} className="text-amber-700" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Two-Factor Authentication</h2>
            </div>
            {twoFAEnabled ? (
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-medium flex items-center gap-1">
                <CheckCircle size={12} />
                Enabled
              </span>
            ) : (
              <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">
                Disabled
              </span>
            )}
          </div>

          {!twoFAEnabled ? (
            <>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-4">
                <AlertCircle size={20} className="text-amber-600 flex-shrink-0" />
                <div className="text-sm text-amber-900">
                  <p className="font-medium">Enhance your account security</p>
                  <p className="text-amber-700">Enable 2FA to add an extra layer of protection</p>
                </div>
              </div>
              <Button
                onClick={() => setShow2FASetup(true)}
                className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white"
              >
                Enable 2FA
              </Button>
            </>
          ) : (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle size={18} className="text-emerald-600" />
                  <p className="font-medium text-emerald-900">2FA is active</p>
                </div>
                <p className="text-sm text-emerald-800 mb-3">Your account is protected with two-factor authentication</p>
                
                {/* Backup Codes Section */}
                <button
                  onClick={() => setShowBackupCodes(!showBackupCodes)}
                  className="text-sm text-emerald-700 hover:text-emerald-800 font-medium flex items-center gap-1"
                >
                  <ChevronRight size={14} className={showBackupCodes ? 'rotate-90 transition' : ''} />
                  {showBackupCodes ? 'Hide' : 'Show'} backup codes
                </button>

                {showBackupCodes && (
                  <div className="mt-3 p-3 bg-white rounded-lg border border-emerald-200">
                    <p className="text-xs text-slate-600 mb-2">Save these codes in a secure place:</p>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {backupCodes.slice(0, 4).map((code, idx) => (
                        <div key={idx} className="bg-slate-100 px-3 py-2 rounded font-mono text-xs text-center">
                          {code}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={copyBackupCodes}
                        className="flex-1 px-3 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-xs font-medium flex items-center justify-center gap-1"
                      >
                        <Copy size={12} />
                        Copy
                      </button>
                      <button
                        onClick={downloadBackupCodes}
                        className="flex-1 px-3 py-2 bg-slate-200 hover:bg-slate-300 rounded-lg text-xs font-medium flex items-center justify-center gap-1"
                      >
                        <Download size={12} />
                        Download
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <Button
                onClick={() => setShow2FASetup(true)}
                variant="outline"
                className="w-full"
              >
                Configure 2FA
              </Button>
            </div>
          )}
        </Card>

        {/* Login Activity */}
        <Card className="p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200 hover:shadow-2xl transition lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center">
                <History size={20} className="text-blue-700" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
            </div>
            <Button variant="outline" size="sm" className="text-xs">
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-indigo-50/50 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.status === 'success' ? 'bg-emerald-100' : 'bg-red-100'
                  }`}>
                    {activity.status === 'success' ? (
                      <CheckCircle size={18} className="text-emerald-700" />
                    ) : (
                      <AlertCircle size={18} className="text-red-700" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 group-hover:text-indigo-700 transition">
                      {activity.action}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                      <span>{activity.location}</span>
                      <span>•</span>
                      <span>{activity.device}</span>
                      <span>•</span>
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-400 group-hover:text-indigo-600" />
              </div>
            ))}
          </div>
        </Card>

        {/* Active Sessions */}
        <Card className="p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200 hover:shadow-2xl transition lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                <Smartphone size={20} className="text-purple-700" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Active Sessions</h2>
            </div>
            <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
              {sessions.length} devices
            </span>
          </div>

          <div className="space-y-3">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="p-4 bg-slate-50 rounded-xl hover:bg-indigo-50/50 transition group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{session.icon}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-slate-900">{session.device}</p>
                        {session.current && (
                          <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2 py-0.5 rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600">{session.browser}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                        <Globe size={12} />
                        <span>{session.location}</span>
                        <span>•</span>
                        <Clock size={12} />
                        <span>Last active: {session.lastActive}</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">IP: {session.ip}</p>
                    </div>
                  </div>
                  {!session.current && (
                    <button
                      onClick={() => handleLogoutSession(session.id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition text-red-600"
                      title="Logout session"
                    >
                      <LogOut size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-200">
            <div className="flex items-center gap-2 text-sm text-amber-800">
              <AlertCircle size={16} />
              <span>Sign out from all other devices?</span>
            </div>
            <button className="mt-2 text-sm text-amber-700 hover:text-amber-800 font-medium underline">
              Sign out everywhere
            </button>
          </div>
        </Card>

        {/* Security Recommendations */}
        <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-2xl shadow-xl lg:col-span-2">
          <h2 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2">
            <ShieldCheck size={20} />
            Security Checklist
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { item: 'Strong password set', done: passwordStrength === 'strong' },
              { item: 'Two-factor authentication enabled', done: twoFAEnabled },
              { item: 'Email verified', done: true },
              { item: 'Recovery email set', done: true },
              { item: 'Phone number verified', done: false },
              { item: 'No suspicious activity', done: true },
            ].map((check, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-white/60 backdrop-blur rounded-xl">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  check.done ? 'bg-emerald-100' : 'bg-slate-200'
                }`}>
                  {check.done ? (
                    <CheckCircle size={14} className="text-emerald-600" />
                  ) : (
                    <X size={14} className="text-slate-500" />
                  )}
                </div>
                <span className={`text-sm ${check.done ? 'text-slate-900 font-medium' : 'text-slate-500'}`}>
                  {check.item}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* 2FA Setup Modal */}
      {show2FASetup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative w-full max-w-2xl">
            <button
              onClick={() => setShow2FASetup(false)}
              className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-slate-100 transition z-10"
            >
              <X size={18} />
            </button>
            <TwoFactorSetup
              onComplete={handleEnable2FA}
              onCancel={() => setShow2FASetup(false)}
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .bg-grid-white {
          background-image: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='16' height='16' fill='none'/%3E%3Cpath d='M0 0H16V16H0V0Z' fill='white' fill-opacity='0.05'/%3E%3C/svg%3E");
        }
        .bg-grid-16 {
          background-size: 16px 16px;
        }
      `}</style>
    </div>
  );
};