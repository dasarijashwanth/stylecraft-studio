'use client';

import React, { useState } from 'react';
import { generateAIResponse, stripMarkdown } from '@/utils/aiService';
import { useToast } from '@/components/Toast';
import {
  Sparkles,
  Volume2,
  Copy,
  Check,
  Loader2,
  BookOpen,
  Send,
  Zap,
  Flame,
  Award,
  Crown
} from 'lucide-react';

export default function BrandContentAI() {
  const { showToast } = useToast();
  const [activeTool, setActiveTool] = useState<'product-desc' | 'social-media' | 'launch-campaign'>('product-desc');
  const [tone, setTone] = useState<'Edgy' | 'Barber Professional' | 'Premium Luxury'>('Edgy');
  const [productName, setProductName] = useState('StyleCraft Instinct Clipper');
  const [customBrief, setCustomBrief] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setAiOutput('');
    setCopied(false);
    
    try {
      const prompt = `Create a ${activeTool} for the product: "${productName}". 
Context: ${customBrief || 'Standard premium launch detail.'} 
Tone: ${tone}`;
      
      const response = await generateAIResponse(prompt, 'brand-content', {
        tool: activeTool,
        tone: tone,
        productName: productName
      });
      
      if (response.success) {
        setAiOutput(response.output);
        showToast('AI response generated successfully!', 'success');
      } else {
        showToast('Failed to generate response.', 'error');
      }
    } catch (error) {
      showToast('An error occurred during generation.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(stripMarkdown(aiOutput));
    setCopied(true);
    showToast('Copied clean response to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  // Simple, bulletproof markdown-to-JSX renderer
  const renderMarkdown = (text: string) => {
    if (!text) return null;
    
    return text.split('\n').map((line, idx) => {
      // Headers
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-xl font-display font-black text-white mt-6 mb-3 flex items-center gap-2 border-b border-white/5 pb-2">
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
      // Blockquotes
      if (line.startsWith('> ')) {
        return (
          <blockquote key={idx} className="border-l-2 border-brand-purple bg-brand-purple/5 p-4 my-4 rounded-r-xl text-slate-300 italic text-sm">
            {line.replace('> ', '').replace(/"/g, '')}
          </blockquote>
        );
      }
      // Bullet points
      if (line.startsWith('* ') || line.startsWith('- ')) {
        const itemText = line.substring(2);
        // Look for bold part inside bullet
        const boldMatch = itemText.match(/^\*\*(.*?)\*\*(.*)/);
        if (boldMatch) {
          return (
            <li key={idx} className="ml-4 list-disc text-slate-300 text-sm mb-1.5">
              <strong className="text-white font-semibold">{boldMatch[1]}</strong>
              {boldMatch[2]}
            </li>
          );
        }
        return (
          <li key={idx} className="ml-4 list-disc text-slate-300 text-sm mb-1.5">{itemText}</li>
        );
      }
      // Horizontal Rule
      if (line === '---') {
        return <hr key={idx} className="my-6 border-[rgba(255,255,255,0.06)]" />;
      }
      // Table rows
      if (line.startsWith('|')) {
        // Skip header boundary line like | :--- | :--- |
        if (line.includes(':---')) return null;
        
        const cols = line.split('|').map(c => c.trim()).filter(c => c !== '');
        const isHeader = idx < 15 && text.split('\n')[idx - 1]?.startsWith('###'); // Simple header check
        
        return (
          <div key={idx} className="grid grid-cols-4 gap-4 p-3 border-b border-white/5 text-xs bg-black/10">
            {cols.map((col, cIdx) => (
              <span key={cIdx} className={cIdx === 0 ? 'font-semibold text-brand-blue' : 'text-slate-300'}>
                {col.replace(/\*\*/g, '')}
              </span>
            ))}
          </div>
        );
      }
      // Regular text or empty lines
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
          <Sparkles className="w-6 h-6 text-brand-purple" /> Brand Content AI
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Compose highly converting product descriptions, multi-channel social scripts, and launch frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Control Panel Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 space-y-5">
            {/* Tool Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Select AI Engine Module
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'product-desc', name: 'Product Desc' },
                  { id: 'social-media', name: 'Social Post' },
                  { id: 'launch-campaign', name: 'Campaign' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTool(t.id as any)}
                    className={`py-2 px-1 text-xs font-bold rounded-xl border transition-all ${
                      activeTool === t.id
                        ? 'bg-brand-purple/20 border-brand-purple text-white shadow-[0_0_10px_rgba(124,58,237,0.2)]'
                        : 'border-white/5 bg-black/20 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Tone Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Brand Tone Accent
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'Edgy', name: 'Edgy Rebel', icon: Flame, color: 'text-orange-400 bg-orange-500/10' },
                  { id: 'Barber Professional', name: 'Barber Pro', icon: Award, color: 'text-brand-blue bg-cyan-500/10' },
                  { id: 'Premium Luxury', name: 'Luxury Elegance', icon: Crown, color: 'text-amber-400 bg-amber-500/10' }
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTone(t.id as any)}
                      className={`py-2 px-2 text-[10px] font-bold rounded-xl border transition-all flex flex-col items-center justify-center gap-1.5 ${
                        tone === t.id
                          ? 'border-brand-purple/50 text-white bg-gradient-to-b from-brand-purple/10 to-transparent'
                          : 'border-white/5 bg-black/20 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${tone === t.id ? 'text-brand-purple animate-pulse' : 'text-slate-500'}`} />
                      <span>{t.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input - Product Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Product Reference Name
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/35 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-brand-blue transition-colors placeholder:text-slate-600"
                placeholder="e.g. StyleCraft Instinct Saber"
              />
            </div>

            {/* Input - Custom Brief */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Custom campaign focus (optional)
              </label>
              <textarea
                value={customBrief}
                onChange={(e) => setCustomBrief(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-black/35 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-brand-blue transition-colors placeholder:text-slate-600 resize-none"
                placeholder="Specify target audience, special colorways, key features, or shipping dates to incorporate..."
              />
            </div>

            {/* Generate Trigger */}
            <button
              onClick={handleGenerate}
              disabled={isLoading || !productName}
              className="w-full py-3.5 rounded-xl btn-glow-purple text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  Synthesizing Copy...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-white" />
                  Run AI Generator
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Area Column */}
        <div className="lg:col-span-7 flex flex-col h-full min-h-[480px]">
          <div className="flex-1 rounded-2xl glass-panel border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent p-6 flex flex-col relative overflow-hidden">
            {/* Glow Backlighting */}
            <div className="absolute -top-1/4 -right-1/4 w-96 h-96 bg-brand-purple/10 rounded-full blur-[80px] pointer-events-none" />

            {/* Header controls for output */}
            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4 z-10">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-purple animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  AI Output Portal
                </span>
              </div>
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
                      Copy Draft
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Content area */}
            <div className="flex-1 overflow-y-auto max-h-[420px] pr-2 z-10">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full space-y-4 py-24">
                  <div className="relative w-14 h-14">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                    <div className="absolute inset-0 rounded-full border-4 border-brand-purple border-t-transparent animate-spin shadow-[0_0_15px_rgba(124,58,237,0.5)]" />
                  </div>
                  <p className="text-xs text-slate-500 font-mono animate-pulse">
                    Synthesizing brand guidelines & styles...
                  </p>
                </div>
              ) : aiOutput ? (
                <div className="space-y-2 prose prose-invert max-w-none">
                  {renderMarkdown(aiOutput)}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-24 text-slate-600">
                  <BookOpen className="w-10 h-10 mb-3 text-slate-700" />
                  <p className="text-sm font-semibold text-slate-500">Output Pending</p>
                  <p className="text-xs max-w-xs mt-1 text-slate-600">
                    Configure the options on the left and run the generator to synthesize customized product copy or marketing campaigns.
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
