'use client';

import React from 'react';
import {
  GraduationCap,
  CheckCircle2,
  AlertOctagon,
  ShieldAlert,
  SearchCheck,
  Play,
  FileText,
  AlertTriangle
} from 'lucide-react';

export default function AITrainingCenter() {
  const sections = [
    {
      title: 'When to Use AI',
      desc: 'Orchestrate models for productivity spikes across appropriate workflows.',
      icon: CheckCircle2,
      color: 'text-brand-blue bg-cyan-500/10 border-brand-blue/20',
      glow: 'shadow-[0_0_20px_rgba(0,212,255,0.06)] hover:border-brand-blue/30',
      bullets: [
        '**Brainstorming concepts:** Generating broad feature lists, product improvements, or visual layout ideas.',
        '**Initial drafts:** Speeding up email campaigns, product copy drafts, or social media scripts.',
        '**Data summaries:** Condensing bulk customer feedback reviews or competitor pricing models.',
        '**Workflow templates:** Writing custom code outlines or standard operating procedures.'
      ]
    },
    {
      title: 'When NOT to Use AI',
      desc: 'Identify tasks that demand absolute human expertise and precision.',
      icon: AlertOctagon,
      color: 'text-red-400 bg-red-500/10 border-red-500/20',
      glow: 'shadow-[0_0_20px_rgba(248,113,113,0.06)] hover:border-red-500/30',
      bullets: [
        '**Raw publishing:** Never deploy content without manual editing or brand verification.',
        '**Legal binding docs:** Refrain from writing final liability contracts or wholesale terms without counsel.',
        '**Safety judgments:** Do not let models approve electrical/battery thermal safety parameters.',
        '**Conflict resolution:** Avoid automated support outputs for critical customer escalation disputes.'
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-display font-extrabold text-white flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-brand-purple" /> AI Training Center
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Internal governance and instructions for team alignment. Learn how to securely leverage AI for grooming innovation.
        </p>
      </div>

      {/* Grid of When to / When Not to */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((sec) => {
          const Icon = sec.icon;
          return (
            <div
              key={sec.title}
              className={`p-6 rounded-2xl glass-panel border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent transition-all duration-300 ${sec.glow} flex flex-col justify-between`}
            >
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${sec.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-100">{sec.title}</h3>
                    <p className="text-[11px] text-slate-500">{sec.desc}</p>
                  </div>
                </div>

                <ul className="space-y-3 pt-2">
                  {sec.bullets.map((bullet, idx) => {
                    const parts = bullet.split('**');
                    return (
                      <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-400 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2 shrink-0" />
                        <span>
                          <strong className="text-slate-200 font-bold">{parts[1]}</strong>
                          {parts[2]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Data Privacy & Safety Rules */}
      <div className="p-6 rounded-2xl glass-panel border border-[rgba(124,58,237,0.15)] bg-gradient-to-br from-violet-950/10 to-slate-900/10 shadow-[0_0_20px_rgba(124,58,237,0.06)] space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl border border-brand-purple/20 bg-brand-purple/10 text-brand-purple">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100">StyleCraft Data Privacy Rules</h3>
            <p className="text-[11px] text-slate-500">Corporate security regulations regarding model prompts.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {[
            {
              title: 'No Customer PII',
              desc: 'Never upload personal customer details, order IDs, shipping addresses, or phone logs into public model APIs.'
            },
            {
              title: 'No Financial Secrets',
              desc: 'Protect corporate trade formulas. Do not paste internal R&D test results or quarterly finance sheets.'
            },
            {
              title: 'Use Secure Workspaces',
              desc: 'Always execute workflows using local company-approved Enterprise API endpoints to avoid data scraping.'
            }
          ].map((rule, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-black/35 border border-white/5 space-y-1.5">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {idx + 1}. {rule.title}
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {rule.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Human Review Importance */}
      <div className="p-6 rounded-2xl glass-panel border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl border border-white/5 bg-black/40 text-brand-blue">
            <SearchCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100">Why Human Review is Mandatory</h3>
            <p className="text-[11px] text-slate-500">The essential verification workflow for corporate compliance.</p>
          </div>
        </div>

        {/* Process Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 relative">
          {[
            { step: '1', title: 'AI Synthesis', desc: 'Run generators to assemble raw drafts and structures.' },
            { step: '2', title: 'Fact Check', desc: 'Manually inspect technical stats, measurements, and claims.' },
            { step: '3', title: 'Brand Alignment', desc: 'Tweak tone details to fit StyleCraft premium guidelines.' },
            { step: '4', title: 'Deploy / Release', desc: 'Securely publish content to newsletters or stores.' }
          ].map((f, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-black/20 border border-white/5 relative flex flex-col justify-between h-32 hover:border-brand-purple/20 transition-all duration-300">
              <div>
                <span className="text-2xl font-display font-black text-brand-purple/25 absolute right-4 top-4">
                  0{f.step}
                </span>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
                  {f.title}
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  {f.desc}
                </p>
              </div>
              <div className="text-[10px] font-mono text-slate-700 flex items-center gap-1 mt-2">
                <Play className="w-2.5 h-2.5" /> Stage Ready
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 items-center p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 text-xs text-amber-500">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>
            <strong>Attention:</strong> Compliance audits are run weekly. Deploying raw unedited model outputs to customer-facing platforms is a breach of guidelines.
          </span>
        </div>
      </div>
    </div>
  );
}
