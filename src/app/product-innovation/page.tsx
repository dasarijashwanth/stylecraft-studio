'use client';

import React, { useState } from 'react';
import { generateAIResponse, stripMarkdown } from '@/utils/aiService';
import { useToast } from '@/components/Toast';
import {
  Lightbulb,
  Send,
  Loader2,
  Copy,
  Check,
  Compass,
  Cpu,
  ArrowRight
} from 'lucide-react';

export default function ProductInnovationAI() {
  const { showToast } = useToast();
  const [productIdea, setProductIdea] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [aiOutput, setAiOutput] = useState('');

  const handleGenerate = async () => {
    if (!productIdea.trim()) return;
    setIsLoading(true);
    setAiOutput('');
    setCopied(false);

    try {
      const response = await generateAIResponse(productIdea, 'product-innovation');
      if (response.success) {
        setAiOutput(response.output);
        showToast('Innovation report compiled!', 'success');
      } else {
        showToast('Failed to compile innovation report.', 'error');
      }
    } catch (error) {
      showToast('An error occurred during evaluation.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(stripMarkdown(aiOutput));
    setCopied(true);
    showToast('Copied clean report to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  // Rendering custom markdown containing charts/positioning graphs
  const renderMarkdown = (text: string) => {
    if (!text) return null;
    return text.split('\n').map((line, idx) => {
      // Headers
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-lg font-display font-black text-white mt-6 mb-3 flex items-center gap-2 border-b border-white/5 pb-2">
            <span className="w-1.5 h-6 bg-brand-purple rounded" />
            {line.replace('### ', '').replace(/\*\*/g, '')}
          </h3>
        );
      }
      if (line.startsWith('#### ')) {
        return (
          <h4 key={idx} className="text-sm font-bold uppercase tracking-wider text-brand-blue mt-4 mb-2">
            {line.replace('#### ', '')}
          </h4>
        );
      }
      // Bullet lists
      if (line.startsWith('* ') || line.startsWith('- ')) {
        const itemText = line.substring(2);
        const boldMatch = itemText.match(/^\*\*(.*?)\*\*(.*)/);
        if (boldMatch) {
          return (
            <li key={idx} className="ml-4 list-disc text-slate-300 text-sm mb-2">
              <strong className="text-white font-semibold">{boldMatch[1]}</strong>
              {boldMatch[2]}
            </li>
          );
        }
        return <li key={idx} className="ml-4 list-disc text-slate-300 text-sm mb-2">{itemText}</li>;
      }
      // Horizontal Rule
      if (line === '---') {
        return <hr key={idx} className="my-5 border-white/5" />;
      }
      // Simple codeblock (for market positioning visual representation)
      if (line.startsWith('`') && line.endsWith('`')) {
        return (
          <code key={idx} className="block font-mono bg-black/45 text-brand-blue p-3 rounded-lg border border-white/5 text-xs my-2 overflow-x-auto whitespace-pre">
            {line.replace(/`/g, '')}
          </code>
        );
      }
      if (line.startsWith('[Market Position') || line.startsWith('Low Cost') || line.startsWith('Generic Tech') || line.includes('▲ (StyleCraft)')) {
        return (
          <div key={idx} className="font-mono text-[11px] text-brand-blue bg-black/35 p-1 px-4 leading-normal">
            {line}
          </div>
        );
      }
      
      if (line.trim() === '') return <div key={idx} className="h-2" />;
      
      // Look for inline bold elements
      const boldParts = line.split(/\*\*(.*?)\*\*/g);
      if (boldParts.length > 1) {
        return (
          <p key={idx} className="text-slate-300 text-sm leading-relaxed mb-3">
            {boldParts.map((part, pIdx) => 
              pIdx % 2 === 1 ? <strong key={pIdx} className="text-white font-bold">{part}</strong> : part
            )}
          </p>
        );
      }
      return <p key={idx} className="text-slate-300 text-sm leading-relaxed mb-3">{line}</p>;
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-display font-extrabold text-white flex items-center gap-2">
          <Lightbulb className="w-6 h-6 text-brand-purple" /> Product Innovation AI
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Input an experimental product idea to analyze potential features, construct USPs, outline improvements, and chart market differentiation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input panel column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Grooming Tool / Accessory Concept
              </label>
              <textarea
                value={productIdea}
                onChange={(e) => setProductIdea(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-black/35 border border-[#1E1E2E] text-sm text-slate-200 focus:outline-none focus:border-brand-purple transition-colors placeholder:text-slate-600 resize-none"
                placeholder="e.g. A cordless magnetic beard hair straightener featuring induction charging and active ionic heat matrix..."
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !productIdea.trim()}
              className="w-full py-3.5 rounded-xl btn-glow-purple text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  Orchestrating Concept Study...
                </>
              ) : (
                <>
                  <Compass className="w-4 h-4 text-white" />
                  Analyze Concept
                </>
              )}
            </button>
          </div>

          {/* Quick Ideas Helper Cards */}
          <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-brand-blue" />
              R&D Focus Areas
            </h4>
            <div className="space-y-2 text-xs text-slate-400 leading-relaxed">
              <p>Explore concepts focused on:</p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {[
                  'Active cooling blades',
                  'Acoustic noise dampers',
                  'Customizable modular grips',
                  'Auto-torque vector motors',
                  'UV-C self-cleaning trimmers',
                  'App-connected speed controllers',
                  'Induction charging stands',
                  'Cryogenic cobalt shears'
                ].map(idea => (
                  <button
                    key={idea}
                    onClick={() => setProductIdea(idea)}
                    className="p-2.5 rounded-xl border border-[#1E1E2E] bg-black/20 hover:border-brand-purple hover:bg-white/[0.02] text-left transition-all text-[11px] text-slate-300 hover-scale"
                  >
                    {idea} <ArrowRight className="w-2.5 h-2.5 text-slate-500 inline ml-1" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Output Panel Column */}
        <div className="lg:col-span-7 flex flex-col h-full min-h-[480px]">
          <div className="flex-1 rounded-2xl bg-[#111118] border border-[#1E1E2E] p-6 flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-center pb-4 border-b border-[#1E1E2E] mb-4 z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Evaluation Report Portal
              </span>
              {aiOutput && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all bg-black/20"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand-blue" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Report
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto max-h-[420px] pr-2 z-10">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full space-y-4 py-24">
                  <div className="relative w-14 h-14">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                    <div className="absolute inset-0 rounded-full border-4 border-brand-purple border-t-transparent animate-spin shadow-[0_0_15px_rgba(124,58,237,0.5)]" />
                  </div>
                  <p className="text-xs text-slate-500 font-mono animate-pulse">
                    Running market simulation models...
                  </p>
                </div>
              ) : aiOutput ? (
                <div className="space-y-1">
                  {renderMarkdown(aiOutput)}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-24 text-slate-600">
                  <Lightbulb className="w-10 h-10 mb-3 text-slate-700" />
                  <p className="text-sm font-semibold text-slate-500">Analysis Pending</p>
                  <p className="text-xs max-w-xs mt-1 text-slate-600">
                    Submit your experimental product concept on the left. The studio's innovation model will compile features, design upgrades, positioning graphs, and USPs.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
