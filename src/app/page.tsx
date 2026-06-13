'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useToast } from '@/components/Toast';
import {
  Clock,
  Sparkles,
  Users,
  Lightbulb,
  Cpu,
  Layers,
  CheckCircle,
  Zap,
  TrendingUp,
  ArrowRight,
  X,
  RefreshCw,
  Server,
  Database,
  BarChart3,
  Activity,
  ChevronRight
} from 'lucide-react';

// Animated Counter Component with requestAnimationFrame and easeOutCubic easing
interface AnimatedCounterProps {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 1200,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = ''
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setCount(easeProgress * value);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(value);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [value, duration]);

  const formatted = count.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return <span className={className}>{prefix}{formatted}{suffix}</span>;
};

export default function Dashboard() {
  const { showToast } = useToast();
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncKey, setSyncKey] = useState(0);

  const tickerItems = [
    { label: 'System status', val: 'All systems operational', status: 'success' },
    { label: 'Response latency', val: '14ms nominal', status: 'info' },
    { label: 'AI Inference', val: '4,812 / hr', status: 'accent' },
    { label: 'Time saved today', val: '18.4 hrs', status: 'accent' },
    { label: 'Support accuracy', val: '99.8% precision', status: 'success' },
    { label: 'Active LLM nodes', val: '4 instances online', status: 'info' },
    { label: 'Workforce seats', val: '39 registered', status: 'purple' },
    { label: 'Partner barbershops', val: '1,840 integrated', status: 'purple' }
  ];

  const metrics = [
    {
      title: 'Time Saved',
      numericValue: 128.5,
      decimals: 1,
      suffix: ' Hrs',
      change: '+14% this week',
      icon: Clock,
      color: 'text-brand-purple',
      glow: '',
      border: 'border-[#1E1E2E]',
      bg: 'bg-[#111118]',
      activeBorder: 'border-brand-purple shadow-[0_0_0_1px_#7F77DD]'
    },
    {
      title: 'Tasks Automated',
      numericValue: 2480,
      decimals: 0,
      suffix: '',
      change: '99.8% accuracy',
      icon: CheckCircle,
      color: 'text-brand-purple',
      glow: '',
      border: 'border-[#1E1E2E]',
      bg: 'bg-[#111118]',
      activeBorder: 'border-brand-purple shadow-[0_0_0_1px_#7F77DD]'
    },
    {
      title: 'Active Departments',
      numericValue: 4,
      decimals: 0,
      suffix: ' Teams',
      change: 'Marketing, CX, R&D, Ops',
      icon: Layers,
      color: 'text-brand-purple',
      glow: '',
      border: 'border-[#1E1E2E]',
      bg: 'bg-[#111118]',
      activeBorder: 'border-brand-purple shadow-[0_0_0_1px_#7F77DD]'
    }
  ];

  const quickActions = [
    {
      title: 'Brand Content AI',
      desc: 'Generate product copy & launch campaigns.',
      href: '/brand-content',
      icon: Sparkles,
      borderColor: 'hover:border-brand-purple'
    },
    {
      title: 'Customer & Barber AI',
      desc: 'Formulate support replies & professional guides.',
      href: '/customer-barber',
      icon: Users,
      borderColor: 'hover:border-brand-purple'
    },
    {
      title: 'Product Innovation AI',
      desc: 'Analyze new product concepts & USPs.',
      href: '/product-innovation',
      icon: Lightbulb,
      borderColor: 'hover:border-brand-purple'
    },
    {
      title: 'Workflow Recommender',
      desc: 'Discover tailored AI recipes for daily tasks.',
      href: '/workflow-recommender',
      icon: Cpu,
      borderColor: 'hover:border-brand-purple'
    }
  ];

  const handleSyncData = async () => {
    setIsSyncing(true);
    showToast('Synchronizing with StyleCraft Cloud database...', 'info');
    
    // Simulate API reload latency
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setSyncKey((prev) => prev + 1);
    setIsSyncing(false);
    showToast('Metrics refreshed. Real-time data synchronized!', 'success');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Real-time Ticker Strip */}
      <div className="ticker-container relative border-y border-[#1E1E2E] bg-[#111118]/60 py-3 overflow-hidden rounded-xl">
        {/* Border Fade Gradients */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0A0A0F] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0A0A0F] to-transparent pointer-events-none z-10" />
        
        <div className="flex whitespace-nowrap min-w-full">
          <div className="flex gap-8 shrink-0 animate-marquee items-center text-[10px] font-mono text-slate-400 uppercase tracking-widest">
            {tickerItems.map((item, idx) => {
              let textClass = 'text-brand-purple';
              let bgClass = 'bg-brand-purple/10 border-brand-purple/20';
              let dotClass = 'bg-brand-purple';
              
              if (item.status === 'success') {
                textClass = 'text-emerald-400';
                bgClass = 'bg-emerald-500/10 border-emerald-500/20';
                dotClass = 'bg-emerald-400';
              } else if (item.status === 'info') {
                textClass = 'text-sky-400';
                bgClass = 'bg-sky-500/10 border-sky-500/20';
                dotClass = 'bg-sky-400';
              } else if (item.status === 'accent') {
                textClass = 'text-[#5DCAA5]';
                bgClass = 'bg-[#5DCAA5]/10 border-[#5DCAA5]/20';
                dotClass = 'bg-[#5DCAA5]';
              }
              
              return (
                <div key={idx} className={`flex items-center gap-2 px-3 py-1 rounded-full border ${bgClass} shrink-0`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dotClass} animate-pulse`} />
                  <span className="text-slate-500 font-extrabold">{item.label}:</span>
                  <span className={`${textClass} font-bold`}>{item.val}</span>
                </div>
              );
            })}
          </div>
          
          <div className="flex gap-8 shrink-0 animate-marquee items-center text-[10px] font-mono text-slate-400 uppercase tracking-widest" aria-hidden="true">
            {tickerItems.map((item, idx) => {
              let textClass = 'text-brand-purple';
              let bgClass = 'bg-brand-purple/10 border-brand-purple/20';
              let dotClass = 'bg-brand-purple';
              
              if (item.status === 'success') {
                textClass = 'text-emerald-400';
                bgClass = 'bg-emerald-500/10 border-emerald-500/20';
                dotClass = 'bg-emerald-400';
              } else if (item.status === 'info') {
                textClass = 'text-sky-400';
                bgClass = 'bg-sky-500/10 border-sky-500/20';
                dotClass = 'bg-sky-400';
              } else if (item.status === 'accent') {
                textClass = 'text-[#5DCAA5]';
                bgClass = 'bg-[#5DCAA5]/10 border-[#5DCAA5]/20';
                dotClass = 'bg-[#5DCAA5]';
              }
              
              return (
                <div key={`dup-${idx}`} className={`flex items-center gap-2 px-3 py-1 rounded-full border ${bgClass} shrink-0`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dotClass} animate-pulse`} />
                  <span className="text-slate-500 font-extrabold">{item.label}:</span>
                  <span className={`${textClass} font-bold`}>{item.val}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Welcome Hero */}
      <div className="relative p-8 rounded-2xl bg-[#111118] border border-[#1E1E2E] overflow-hidden hero-fade-in">
        <div className="relative z-10 space-y-4 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-purple text-xs font-bold uppercase tracking-wider animate-pulse-glow">
            <Zap className="w-3.5 h-3.5 animate-zap-pulse" /> StyleCraft Command Center
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-white leading-tight animate-hero-title">
            Elevate Grooming Innovation with <span className="text-brand-purple font-black">AI Orchestration</span>
          </h2>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed animate-hero-subtitle">
            Welcome to the StyleCraft AI Studio. Empowering your marketing, customer care, and product development divisions with high-impact, brand-consistent artificial intelligence models.
          </p>
        </div>
      </div>

      {/* Metrics Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-500 font-display">
            Core Studio Impact (Click a card to inspect)
          </h3>
          <button
            onClick={handleSyncData}
            disabled={isSyncing}
            className="text-[10px] uppercase font-bold text-slate-400 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 bg-black/30 hover:border-white/10 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-brand-blue' : 'text-slate-400'}`} />
            Sync Realtime Data
          </button>
        </div>
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {metrics.map((m) => {
            const Icon = m.icon;
            const isSelected = selectedMetric === m.title;
            return (
              <div
                key={m.title}
                onClick={() => setSelectedMetric(isSelected ? null : m.title)}
                className={`p-6 rounded-2xl border ${m.bg} cursor-pointer transition-all duration-300 hover:-translate-y-1 group ${
                  isSelected ? m.activeBorder : `${m.border} ${m.glow}`
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/5 group-hover:border-white/10 transition-colors">
                    <Icon className={`w-6 h-6 ${m.color}`} />
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">
                    <TrendingUp className="w-3 h-3" /> Live
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-semibold mb-1 uppercase tracking-wider">{m.title}</p>
                <p className="text-3xl font-display font-extrabold text-white tracking-tight mb-1">
                  <AnimatedCounter key={`${m.title}-${syncKey}`} value={m.numericValue} decimals={m.decimals} suffix={m.suffix} />
                </p>
                
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-[#1E1E2E]">
                  <span className="text-[11px] text-slate-500 font-medium">{m.change}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-0.5 transition-colors ${
                    isSelected ? 'text-brand-purple' : 'text-slate-400 group-hover:text-slate-200'
                  }`}>
                    {isSelected ? 'Collapse' : 'Inspect Log'}
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'rotate-90' : 'group-hover:translate-x-0.5'}`} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Real-time Dynamic Info Panel */}
        {selectedMetric && (
          <div className="mt-6 p-6 rounded-2xl bg-[#111118] border border-brand-purple/20 shadow-none animate-slide-in relative overflow-hidden">
            
            {/* Header controls */}
            <div className="flex justify-between items-center pb-4 border-b border-[#1E1E2E] mb-6">
              <div className="flex items-center gap-2">
                <Database className="w-4.5 h-4.5 text-brand-purple" />
                <h4 className="font-display font-black text-sm uppercase tracking-wider text-slate-200">
                  Realtime Analytics: {selectedMetric}
                </h4>
              </div>
              <button
                onClick={() => setSelectedMetric(null)}
                className="p-1 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Time Saved Metric Details */}
            {selectedMetric === 'Time Saved' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-brand-purple" /> Division Efficiency Metrics
                  </h5>
                  <div className="space-y-4 pt-1">
                    {[
                      { dept: 'Marketing Hub', hours: 45.2, pct: '35%', fill: 'w-[35%] bg-brand-purple' },
                      { dept: 'Customer Care & Barber relations', hours: 52.1, pct: '41%', fill: 'w-[41%] bg-[#5DCAA5]' },
                      { dept: 'Product R&D / Innovation', hours: 31.2, pct: '24%', fill: 'w-[24%] bg-slate-400' }
                    ].map((row, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-300">{row.dept}</span>
                          <span className="text-white font-mono">
                            <AnimatedCounter key={`sub-dept-${index}-${syncKey}`} value={row.hours} decimals={1} suffix=" Hrs" />{' '}
                            <span className="text-slate-500 font-normal">({row.pct})</span>
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-900 overflow-hidden border border-white/[0.02]">
                          <div className={`h-full rounded-full ${row.fill}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold uppercase tracking-widest text-[#5DCAA5]">Top Time Savers</h5>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Delegating support templates and aftercare recommendations to the AI engine resulted in a **91% decrease** in ticket processing bottlenecks.
                    </p>
                  </div>
                  <div className="flex justify-between text-xs border-t border-white/5 pt-3 mt-2 font-mono">
                    <span className="text-slate-500">Last Sync:</span>
                    <span className="text-emerald-400 font-bold">1 min ago (Live feed)</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tasks Automated Details */}
            {selectedMetric === 'Tasks Automated' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-brand-purple" /> Live Automation Feed
                  </h5>
                  <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                    {[
                      { tool: 'Brand Content AI', act: 'Compiled campaign blueprint', time: '10s ago', size: '2.4KB' },
                      { tool: 'Customer Support', act: 'Resolved shipping delay claim', time: '1m ago', size: '1.8KB' },
                      { tool: 'Barber Assistant', act: 'Drafted sensitive skin consultation', time: '4m ago', size: '3.1KB' },
                      { tool: 'Workflow Recommender', act: 'Parsed stock checker optimization', time: '12m ago', size: '1.2KB' }
                    ].map((feed, index) => (
                      <div key={index} className="flex justify-between items-center p-2.5 rounded-lg bg-black/20 border border-white/5 text-[11px] font-mono">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#5DCAA5] animate-pulse" />
                          <span className="text-brand-purple font-bold shrink-0">{feed.tool}</span>
                          <span className="text-slate-400 truncate">{feed.act}</span>
                        </div>
                        <div className="flex gap-3 text-slate-600 font-semibold text-right shrink-0">
                          <span>{feed.size}</span>
                          <span className="text-slate-500">{feed.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold uppercase tracking-widest text-[#5DCAA5]">Total Query Breakdown</h5>
                    <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                      {[
                        { name: 'CX Mailer', val: 1020 },
                        { name: 'Copy Gen', val: 840 },
                        { name: 'Campaigns', val: 620 }
                      ].map((item, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-black/40 border border-white/5">
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{item.name}</p>
                          <p className="text-base font-display font-black text-white mt-1 font-mono">
                            <AnimatedCounter key={`sub-breakdown-${idx}-${syncKey}`} value={item.val} decimals={0} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between text-xs border-t border-white/5 pt-3 mt-2 font-mono">
                    <span className="text-slate-500">Operation Success:</span>
                    <span className="text-emerald-400 font-bold">99.8% precision rate</span>
                  </div>
                </div>
              </div>
            )}

            {/* Active Departments Details */}
            {selectedMetric === 'Active Departments' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                    <Server className="w-4 h-4 text-brand-purple" /> Active LLM Model Deployments
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {[
                      { model: 'StyleCraft-Copy-v4', status: 'Online', glow: 'bg-emerald-400' },
                      { model: 'Barber-Vector-v2', status: 'Online', glow: 'bg-emerald-400' },
                      { model: 'CX-Mail-Assistant-v1', status: 'Online', glow: 'bg-emerald-400' },
                      { model: 'Ideation-RND-Engine', status: 'Idle', glow: 'bg-amber-400' }
                    ].map((node, index) => (
                      <div key={index} className="p-3 rounded-lg bg-black/20 border border-white/5 flex items-center justify-between font-mono text-[11px]">
                        <span className="text-slate-300 truncate pr-2">{node.model}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`w-2 h-2 rounded-full ${node.glow}`} />
                          <span className="text-slate-500 font-semibold">{node.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black/30 border border-white/5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold uppercase tracking-widest text-[#5DCAA5]">Workforce Distribution</h5>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Commercial seats: **39 registered staff members** across Marketing, CX, Operations, and Barber HQ divisions.
                    </p>
                  </div>
                  <div className="flex justify-between text-xs border-t border-white/5 pt-3 mt-2 font-mono">
                    <span className="text-slate-500">API Load:</span>
                    <span className="text-emerald-400 font-bold">0.45 tokens/sec (Nominal)</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Access Tools */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-500 font-display">
            Active AI Engine Modules
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                href={action.href}
                className="group p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] hover:box-shadow-[0_0_0_1px_#7F77DD] hover:border-brand-purple transition-all duration-300 flex flex-col justify-between h-48 hover-scale"
              >
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl border border-brand-purple/20 bg-brand-purple/5 flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
                    <Icon className="feature-icon-purple" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {action.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {action.desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-bold tracking-wider text-brand-purple uppercase mt-4">
                  Deploy Engine <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] lg:col-span-2 space-y-4">
          <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-300">
            System Usage Log
          </h4>
          <div className="space-y-3">
            {[
              { time: '10:42 AM', dept: 'Marketing', action: 'Generated Instagram caption - Tone: Edgy', status: 'Success' },
              { time: '09:15 AM', dept: 'CX & Barber', action: 'Custom response for blade alignment issues', status: 'Success' },
              { time: 'Yesterday', dept: 'R&D', action: 'Evaluated "Titanium Hybrid Blade" concept', status: 'Success' },
              { time: '2 days ago', dept: 'Marketing', action: 'Campaign draft for "Instinct-Trimmer"', status: 'Success' }
            ].map((log, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-black/20 border border-[#1E1E2E] text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-slate-500">{log.time}</span>
                  <span className="px-1.5 py-0.5 rounded bg-brand-purple/10 border border-brand-purple/10 text-brand-purple text-[10px] font-bold uppercase">
                    {log.dept}
                  </span>
                  <span className="text-slate-300 font-medium">{log.action}</span>
                </div>
                <span className="text-[10px] font-bold text-[#5DCAA5] bg-[#5DCAA5]/10 px-2 py-0.5 rounded border border-[#5DCAA5]/10">
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-300">
              Barber Community Reach
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your automated barber communications have reached{' '}
              <strong className="text-white font-bold font-mono">
                <AnimatedCounter key={`shops-${syncKey}`} value={1840} decimals={0} />
              </strong>{' '}
              partner shops this month, boosting aftersales engagement by{' '}
              <strong className="text-white font-bold font-mono">
                <AnimatedCounter key={`boost-${syncKey}`} value={32} decimals={0} suffix="%" />
              </strong>.
            </p>
            <div className="flex gap-2 items-center">
              <span className="text-2xl font-display font-extrabold text-[#5DCAA5] font-mono">
                <AnimatedCounter key={`reach-${syncKey}`} value={84.2} decimals={1} suffix="%" />
              </span>
              <span className="text-[10px] text-[#5DCAA5] font-bold bg-[#5DCAA5]/10 border border-[#5DCAA5]/10 px-1.5 py-0.5 rounded font-mono">
                <AnimatedCounter key={`conv-${syncKey}`} value={4.5} decimals={1} prefix="+" suffix="% conversion" />
              </span>
            </div>
          </div>
          <div className="pt-4 border-t border-[#1E1E2E] mt-4">
            <Link
              href="/customer-barber"
              className="w-full flex items-center justify-center py-2 px-4 rounded-xl bg-brand-purple text-xs font-bold text-white transition-all hover:scale-[1.03] duration-200"
            >
              Open Consultation AI
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
