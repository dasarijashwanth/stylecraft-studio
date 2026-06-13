'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Sparkles,
  Users,
  Lightbulb,
  Cpu,
  BookOpen,
  GraduationCap,
  Menu,
  X,
  Radio,
  Zap,
  User,
  LogOut,
  Lock,
  Mail,
  UserCheck
} from 'lucide-react';
import { ToastProvider, useToast } from './Toast';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  desc: string;
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard, desc: 'Overview & metrics' },
  { name: 'Brand Content AI', href: '/brand-content', icon: Sparkles, desc: 'Copy & campaigns' },
  { name: 'Product Launch 60s', href: '/product-launch', icon: Zap, desc: 'Launch assets in 60s' },
  { name: 'Customer & Barber AI', href: '/customer-barber', icon: Users, desc: 'CX & consultation' },
  { name: 'Product Innovation AI', href: '/product-innovation', icon: Lightbulb, desc: 'Concept testing' },
  { name: 'Workflow Recommender', href: '/workflow-recommender', icon: Cpu, desc: 'Efficiency builder' },
  { name: 'Prompt Library', href: '/prompt-library', icon: BookOpen, desc: 'Standard templates' },
  { name: 'AI Training Center', href: '/training-center', icon: GraduationCap, desc: 'Guidelines & safety' }
];

interface UserSession {
  email: string;
  name: string;
}

// Inner wrapper component to leverage the useToast hook
function AppLayoutInner({ children }: { children: React.ReactNode }) {
  const { showToast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  
  // Auth States
  const [currentUser, setCurrentUser] = useState<UserSession | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  
  // Form Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Local state for user database display
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([]);

  // Initial user database config
  useEffect(() => {
    setMounted(true);
    
    // Check if user database exists, otherwise initialize it with demo account
    let db = localStorage.getItem('stylecraft_users');
    if (!db) {
      const initialUsers = [
        { email: 'admin@stylecraft.com', password: 'admin123', name: 'Barber HQ Admin' }
      ];
      localStorage.setItem('stylecraft_users', JSON.stringify(initialUsers));
      db = JSON.stringify(initialUsers);
    }

    try {
      setRegisteredUsers(JSON.parse(db || '[]'));
    } catch (e) {
      setRegisteredUsers([]);
    }

    // Check if session exists
    const session = localStorage.getItem('stylecraft_session');
    if (session) {
      try {
        setCurrentUser(JSON.parse(session));
      } catch (e) {
        localStorage.removeItem('stylecraft_session');
      }
    }
  }, []);

  const handleLogin = (e?: React.FormEvent, customEmail?: string, customPassword?: string) => {
    if (e) e.preventDefault();
    
    const targetEmail = (customEmail || email).trim();
    const targetPassword = customPassword || password;

    if (!targetEmail || !targetPassword) {
      showToast('Please enter both email and password.', 'error');
      return;
    }

    const db = localStorage.getItem('stylecraft_users');
    if (!db) return;

    try {
      const users = JSON.parse(db);
      const matchedUser = users.find(
        (u: any) => u.email.toLowerCase() === targetEmail.toLowerCase() && u.password === targetPassword
      );

      if (matchedUser) {
        const sessionData = { email: matchedUser.email, name: matchedUser.name };
        localStorage.setItem('stylecraft_session', JSON.stringify(sessionData));
        setCurrentUser(sessionData);
        showToast(`Welcome back, ${matchedUser.name}!`, 'success');
        
        // Reset inputs
        setEmail('');
        setPassword('');
      } else {
        showToast('Invalid email or password. Try again.', 'error');
      }
    } catch (err) {
      showToast('Authentication error.', 'error');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password) {
      showToast('Please fill out all registration fields.', 'error');
      return;
    }

    const db = localStorage.getItem('stylecraft_users');
    if (!db) return;

    try {
      const users = JSON.parse(db);
      const userExists = users.some((u: any) => u.email.toLowerCase() === email.trim().toLowerCase());

      if (userExists) {
        showToast('An account with this email already exists.', 'error');
        return;
      }

      // Add user to database
      const newUser = { email: email.trim(), password, name: name.trim() };
      users.push(newUser);
      localStorage.setItem('stylecraft_users', JSON.stringify(users));
      setRegisteredUsers(users); // Keep local state in sync!

      // Auto login
      const sessionData = { email: newUser.email, name: newUser.name };
      localStorage.setItem('stylecraft_session', JSON.stringify(sessionData));
      setCurrentUser(sessionData);
      
      showToast(`Account created! Welcome, ${newUser.name}!`, 'success');
      
      // Reset inputs
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      showToast('Failed to create account.', 'error');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('stylecraft_session');
    setCurrentUser(null);
    setMobileMenuOpen(false);
    showToast('Logged out successfully.', 'info');
  };

  const handleResetDatabase = () => {
    const initialUsers = [
      { email: 'admin@stylecraft.com', password: 'admin123', name: 'Barber HQ Admin' }
    ];
    localStorage.setItem('stylecraft_users', JSON.stringify(initialUsers));
    setRegisteredUsers(initialUsers);
    showToast('Database reset to default sample login.', 'info');
  };

  const fillDemoCredentials = () => {
    setEmail('admin@stylecraft.com');
    setPassword('admin123');
    handleLogin(undefined, 'admin@stylecraft.com', 'admin123');
  };

  // Hydration state check
  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 rounded-full border-4 border-slate-900/40" />
          <div className="absolute inset-0 rounded-full border-4 border-brand-purple border-t-transparent animate-spin" />
        </div>
      </div>
    );
  }

  // RENDER LOGIN / SIGNUP SCREEN
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] text-slate-100 flex items-center justify-center p-4 md:p-8 relative overflow-hidden">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch z-10 my-4 hero-fade-in">
          
          {/* Left Column: Brand Header & Login Form Card */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            {/* Brand Header */}
            <div className="text-center lg:text-left space-y-2 lg:pl-2">
              <div className="mx-auto lg:mx-0 w-12 h-12 rounded-2xl bg-brand-purple flex items-center justify-center shadow-[0_0_20px_rgba(127,119,221,0.2)]">
                <Zap className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="font-display font-black text-3xl tracking-wider text-white uppercase">
                  STYLECRAFT
                </h1>
                <span className="text-xs uppercase font-bold tracking-widest text-brand-blue block mt-1">
                  AI Studio Entrance
                </span>
              </div>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl glass-panel border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent p-6 md:p-8 shadow-[0_0_30px_rgba(0,0,0,0.4)] space-y-6">
              {/* Tab Switches */}
              <div className="flex border-b border-white/5 pb-0.5">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 pb-3 text-xs font-bold uppercase tracking-wider transition-colors relative cursor-pointer ${
                    authMode === 'login' ? 'text-brand-purple' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Sign In
                  {authMode === 'login' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-purple shadow-[0_0_8px_rgba(124,58,237,0.8)]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('signup')}
                  className={`flex-1 pb-3 text-xs font-bold uppercase tracking-wider transition-colors relative cursor-pointer ${
                    authMode === 'signup' ? 'text-brand-blue' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  Register / Sign Up
                  {authMode === 'signup' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue shadow-[0_0_8px_rgba(0,212,255,0.8)]" />
                  )}
                </button>
              </div>

              {/* Login Form */}
              {authMode === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="admin@stylecraft.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-200 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-200 focus:outline-none focus:border-brand-purple transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 mt-2 rounded-xl btn-glow-purple text-xs font-bold text-white uppercase tracking-wider cursor-pointer"
                  >
                    Enter Studio
                  </button>
                </form>
              ) : (
                /* Signup Form */
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Full Name
                    </label>
                    <div className="relative">
                      <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="e.g. John Doe"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-200 focus:outline-none focus:border-brand-blue transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="john@example.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-200 focus:outline-none focus:border-brand-blue transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder="Create Password"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-200 focus:outline-none focus:border-brand-blue transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 mt-2 rounded-xl btn-glow-blue text-xs font-bold text-slate-900 uppercase tracking-wider cursor-pointer font-bold"
                  >
                    Create Account
                  </button>
                </form>
              )}

              {/* Quick Demo Login Option */}
              {authMode === 'login' && (
                <div className="pt-4 border-t border-white/5 mt-2">
                  <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="w-full p-4 rounded-xl border border-dashed border-brand-purple/20 bg-brand-purple/5 hover:bg-brand-purple/10 transition-colors flex items-center justify-between text-left group cursor-pointer"
                  >
                    <div>
                      <p className="text-[10px] uppercase font-bold text-brand-purple">
                        Quick Demo Entrance
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Email: <span className="font-mono text-slate-300">admin@stylecraft.com</span>
                        <br />
                        Password: <span className="font-mono text-slate-300">admin123</span>
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple group-hover:scale-105 transition-transform">
                      <PlayDemoIcon className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Database Registry & Sample Logins */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="rounded-2xl glass-panel border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent p-6 md:p-8 shadow-[0_0_30px_rgba(0,0,0,0.4)] space-y-6 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
                      System Registry & Demo
                    </h3>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      Simulated client-side user database
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest font-mono">
                      DB Active
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-400 leading-relaxed mt-4">
                  To show how the authentication system works, here are the sample login details. You can also click the <strong>Register / Sign Up</strong> tab on the left to create a new custom account with your own details. It will be added to this simulated database registry in real-time, allowing you to log in instantly!
                </p>
              </div>

              {/* Registered Accounts List */}
              <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Registered Accounts ({registeredUsers.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleResetDatabase}
                    className="text-[9px] font-semibold text-red-400 hover:text-red-300 uppercase tracking-wider transition-colors cursor-pointer bg-red-950/20 hover:bg-red-950/40 px-2 py-1 rounded border border-red-500/20"
                  >
                    Reset Database
                  </button>
                </div>

                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {registeredUsers.map((u) => (
                    <div
                      key={u.email}
                      className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between group hover:border-brand-purple/30 transition-all"
                    >
                      <div className="space-y-1 select-none">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-200">
                            {u.name}
                          </span>
                          {u.email === 'admin@stylecraft.com' && (
                            <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest bg-brand-purple/20 text-brand-purple border border-brand-purple/25">
                              Sample / Demo
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 font-mono">
                          Email: <span className="text-slate-300">{u.email}</span>
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono">
                          Password: <span className="text-slate-300">{u.password}</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setEmail(u.email);
                          setPassword(u.password);
                          handleLogin(undefined, u.email, u.password);
                        }}
                        className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-white/5 hover:bg-brand-purple/20 border border-white/5 hover:border-brand-purple/30 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Zap className="w-3 h-3 text-brand-blue group-hover:animate-pulse" />
                        Autologin
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  // RENDER SECURE SYSTEM WORKSPACE
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-slate-100 flex flex-col md:flex-row relative hero-fade-in">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 z-20 bg-[#111118] border-r border-[#1E1E2E]">
        {/* Logo */}
        <Link href="/" className="p-6 border-b border-[#1E1E2E] flex items-center gap-3 hover:opacity-85 transition-opacity duration-300">
          <div className="w-10 h-10 rounded-xl bg-brand-purple flex items-center justify-center shadow-[0_0_15px_rgba(127,119,221,0.2)]">
            <Zap className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-lg tracking-wider text-white">
              STYLECRAFT
            </h1>
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-blue">
              AI Studio
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? 'bg-[#1E1E2E] border-l-2 border-brand-purple text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#111118] border border-transparent'
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? 'text-brand-purple' : 'text-slate-400 group-hover:text-brand-purple'
                  }`}
                />
                <div>
                  <p className={`text-sm font-semibold ${isActive ? 'text-slate-100' : 'text-slate-300'}`}>
                    {item.name}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium tracking-wide">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-[#1E1E2E] bg-black/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300">
              <User className="w-5 h-5 text-brand-purple" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200 truncate max-w-[120px]" title={currentUser.name}>
                {currentUser.name}
              </p>
              <p className="text-[10px] text-slate-500">Premium Account</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5 cursor-pointer"
            title="Logout Session"
          >
            <LogOut className="w-4.5 h-4.5" />
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 navbar-blur sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2 hover:opacity-85 transition-opacity duration-300">
          <div className="w-8 h-8 rounded-lg bg-brand-purple flex items-center justify-center shadow-[0_0_10px_rgba(127,119,221,0.2)]">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="font-display font-black text-sm tracking-wider text-white">
              STYLECRAFT
            </h1>
            <span className="text-[8px] uppercase tracking-widest text-brand-blue font-bold">
              AI Studio
            </span>
          </div>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-80 max-w-[85%] bg-[#0A0A0F] border-r border-[#1E1E2E] p-6 flex flex-col z-10">
            <div className="flex items-center justify-between mb-8">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="font-display font-extrabold tracking-wider text-white text-lg hover:opacity-85 transition-opacity duration-300">
                STYLECRAFT AI
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-200 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-[#1E1E2E] border-l-2 border-brand-purple text-white'
                        : 'text-slate-400 hover:bg-white/5'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-brand-purple' : 'text-slate-400'}`} />
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-[10px] text-slate-500">{item.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#1E1E2E] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center">
                  <User className="w-4 h-4 text-brand-purple" />
                </div>
                <div>
                  <p className="text-xs font-semibold">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-500 font-medium">Premium</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5 cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content Wrapper */}
      <div className="flex-1 md:pl-72 flex flex-col min-h-screen">
        {/* Top Bar for status/info on Desktop */}
        <div className="hidden md:flex items-center justify-between px-8 py-4 navbar-blur sticky top-0 z-10">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="font-semibold text-slate-300">Department Status:</span>
            <span className="px-2 py-0.5 rounded bg-brand-purple/10 text-brand-purple font-medium border border-brand-purple/20 text-[11px]">
              Marketing HQ
            </span>
            <span className="px-2 py-0.5 rounded bg-brand-blue/10 text-brand-blue font-medium border border-brand-blue/20 text-[11px]">
              Product & Barber CX
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest font-mono">
                AI Hub Online
              </span>
            </div>
            <div className="w-px h-4 bg-slate-800" />
            <span className="text-xs text-slate-500 font-mono">v1.2.0-STABLE</span>
          </div>
        </div>

        {/* Page Body Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

// Simple Play icon component for demo login trigger button
function PlayDemoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AppLayoutInner>{children}</AppLayoutInner>
    </ToastProvider>
  );
}
