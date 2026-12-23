import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { INITIAL_USERS } from '../mockData';
import { Shield, Lock, User as UserIcon, Eye, EyeOff, AlertCircle, HeartPulse, Stethoscope } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('Administrator');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const foundUser = INITIAL_USERS.find(u => u.username.toLowerCase() === username.trim().toLowerCase());
    if (foundUser) {
      onLogin(foundUser);
    } else {
      // Allow any login with preset or demo
      const newUser: User = {
        username: username || 'user',
        role: selectedRole,
        fullName: username === 'admin' ? 'Dr. Elizabeth Vance' : username === 'doctor' ? 'Dr. Robert Chen' : 'Hospital Staff Member',
        department: selectedRole === 'Doctor' ? 'Medical Staff' : 'Administration'
      };
      onLogin(newUser);
    }
  };

  const handleQuickDemoLogin = (role: UserRole, uname: string) => {
    setUsername(uname);
    setSelectedRole(role);
    const foundUser = INITIAL_USERS.find(u => u.username === uname) || {
      username: uname,
      role: role,
      fullName: uname === 'admin' ? 'Dr. Elizabeth Vance' : uname === 'doctor' ? 'Dr. Robert Chen' : 'Staff Member',
      department: 'General'
    };
    onLogin(foundUser);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F7] flex items-center justify-center p-4 selection:bg-[#B87580] selection:text-white">
      {/* Desktop Window Frame Wrapper */}
      <div className="w-full max-w-4xl bg-[#FFFFFF] rounded-xl border border-[#EADDE0] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Brand Panel (Dusty Rose Theme) */}
        <div className="w-full md:w-5/12 bg-gradient-to-br from-[#B87580] to-[#D49AA3] p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none">
            <HeartPulse size={240} />
          </div>
          
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm mb-6">
              <Stethoscope size={14} />
              <span>Java Swing Architecture Edition</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight mb-3">CuraCare</h1>
            <p className="text-[#F5E5E5] text-sm leading-relaxed">
              CuraCare – Hospital Patient Management System. Designed with precision, elegance, and robust enterprise workflows.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            <div className="text-xs text-[#F5E5E5]/80 font-mono uppercase tracking-wider">Quick Demo Credentials:</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('Administrator', 'admin')}
                className="text-left bg-white/10 hover:bg-white/20 transition p-2 rounded text-xs border border-white/20"
              >
                <div className="font-bold">Admin Portal</div>
                <div className="text-[#F5E5E5] text-[10px]">User: admin</div>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('Doctor', 'doctor')}
                className="text-left bg-white/10 hover:bg-white/20 transition p-2 rounded text-xs border border-white/20"
              >
                <div className="font-bold">Doctor Portal</div>
                <div className="text-[#F5E5E5] text-[10px]">User: doctor</div>
              </button>
            </div>
          </div>

          <div className="text-xs text-[#F5E5E5]/60 pt-6 border-t border-white/10">
            © 2026 CuraCare Systems • Java Desktop Suite
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col justify-center bg-white">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#343039] mb-1">Secure Sign In</h2>
            <p className="text-sm text-[#777078]">Enter your credentials to access the hospital management console.</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-[#C65D68]/10 border border-[#C65D68]/30 rounded-lg flex items-center gap-3 text-[#C65D68] text-sm animate-shake">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-2">
                User Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                className="w-full px-4 py-2.5 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-sm text-[#343039] focus:outline-none focus:border-[#B87580] transition"
              >
                <option value="Administrator">Administrator</option>
                <option value="Doctor">Medical Doctor</option>
                <option value="Receptionist">Front Desk Receptionist</option>
                <option value="Billing Officer">Billing & Finance Officer</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-2">
                Username ID
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#777078]">
                  <UserIcon size={16} />
                </span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. admin or doctor"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-sm text-[#343039] focus:outline-none focus:border-[#B87580] transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#343039] uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#777078]">
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-[#FAF7F7] border border-[#EADDE0] rounded-lg text-sm text-[#343039] focus:outline-none focus:border-[#B87580] transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#777078] hover:text-[#343039]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#777078]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-[#EADDE0] text-[#B87580] focus:ring-[#B87580]" />
                <span>Remember session</span>
              </label>
              <a href="#help" onClick={(e) => { e.preventDefault(); alert("Please contact hospital IT administration at ext. 4001 for credential resets."); }} className="text-[#B87580] hover:underline font-medium">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#B87580] hover:bg-[#a66470] text-white font-semibold rounded-lg shadow-md transition flex items-center justify-center gap-2 text-sm"
            >
              <Shield size={16} />
              <span>Launch Hospital System</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
