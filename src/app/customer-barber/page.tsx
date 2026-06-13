'use client';

import React, { useState } from 'react';
import { generateAIResponse, stripMarkdown } from '@/utils/aiService';
import { useToast } from '@/components/Toast';
import {
  Users,
  MessageSquareCode,
  Scissors,
  Send,
  Loader2,
  Copy,
  Check,
  HelpCircle,
  Sparkles
} from 'lucide-react';

export default function CustomerBarberAI() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<'support' | 'barber-assistant'>('support');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [aiOutput, setAiOutput] = useState('');

  // Form Fields
  const [customerIssue, setCustomerIssue] = useState('');
  const [clientRequest, setClientRequest] = useState('');

  const handleGenerate = async () => {
    setIsLoading(true);
    setAiOutput('');
    setCopied(false);

    try {
      if (activeTab === 'support') {
        const response = await generateAIResponse(customerIssue, 'customer-barber', {
          tool: 'customer-support'
        });
        if (response.success) {
          setAiOutput(response.output);
          showToast('Customer reply generated!', 'success');
        } else {
          showToast('Failed to generate customer reply.', 'error');
        }
      } else {
        const response = await generateAIResponse(clientRequest, 'customer-barber', {
          tool: 'barber-comm'
        });
        if (response.success) {
          setAiOutput(response.output);
          showToast('Barber guide generated!', 'success');
        } else {
          showToast('Failed to generate barber guide.', 'error');
        }
      }
    } catch (error) {
      showToast('An error occurred.', 'error');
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

  // Markdown renderer helper
  const renderMarkdown = (text: string) => {
    if (!text) return null;
    return text.split('\n').map((line, idx) => {
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-lg font-display font-black text-white mt-6 mb-3 flex items-center gap-2 border-b border-white/5 pb-2">
            <span className="w-1.5 h-6 bg-brand-blue rounded" />
            {line.replace('### ', '').replace(/\*\*/g, '')}
          </h3>
        );
      }
      if (line.startsWith('#### ')) {
        return (
          <h4 key={idx} className="text-xs font-bold uppercase tracking-wider text-brand-purple mt-4 mb-2">
            {line.replace('#### ', '')}
          </h4>
        );
      }
      if (line.startsWith('* ') || line.startsWith('- ')) {
        const itemText = line.substring(2);
        const boldMatch = itemText.match(/^\*\*(.*?)\*\*(.*)/);
        if (boldMatch) {
          return (
            <li key={idx} className="ml-4 list-disc text-slate-300 text-sm mb-1.5">
              <strong className="text-white font-semibold">{boldMatch[1]}</strong>
              {boldMatch[2]}
            </li>
          );
        }
        return <li key={idx} className="ml-4 list-disc text-slate-300 text-sm mb-1.5">{itemText}</li>;
      }
      if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
        const itemText = line.substring(3);
        const boldMatch = itemText.match(/^\*\*(.*?)\*\*(.*)/);
        if (boldMatch) {
          return (
            <li key={idx} className="ml-4 list-decimal text-slate-300 text-sm mb-1.5">
              <strong className="text-white font-semibold">{boldMatch[1]}</strong>
              {boldMatch[2]}
            </li>
          );
        }
        return <li key={idx} className="ml-4 list-decimal text-slate-300 text-sm mb-1.5">{itemText}</li>;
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
          <Users className="w-6 h-6 text-brand-blue" /> Customer & Barber Relations AI
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Streamline communications. Generate support resolutions or compose hair consultations & retail product upsells.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/5 gap-4">
        <button
          onClick={() => {
            setActiveTab('support');
            setAiOutput('');
          }}
          className={`pb-3 text-sm font-bold tracking-wider uppercase transition-colors flex items-center gap-2 relative ${
            activeTab === 'support' ? 'text-brand-blue' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <MessageSquareCode className="w-4 h-4" /> Customer Support Reply
          {activeTab === 'support' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-blue shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
          )}
        </button>
        <button
          onClick={() => {
            setActiveTab('barber-assistant');
            setAiOutput('');
          }}
          className={`pb-3 text-sm font-bold tracking-wider uppercase transition-colors flex items-center gap-2 relative ${
            activeTab === 'barber-assistant' ? 'text-brand-purple' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <Scissors className="w-4 h-4" /> Barber Assistant
          {activeTab === 'barber-assistant' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-purple shadow-[0_0_10px_rgba(124,58,237,0.8)]" />
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input panel */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-2xl glass-panel border border-white/5 space-y-5">
            {activeTab === 'support' ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquareCode className="w-4 h-4 text-brand-blue" />
                    Customer Issue Brief
                  </h3>
                  <p className="text-xs text-slate-500">
                    Input the email, request, or issue details submitted by the client.
                  </p>
                </div>
                <textarea
                  value={customerIssue}
                  onChange={(e) => setCustomerIssue(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl bg-black/35 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-brand-blue transition-colors placeholder:text-slate-600 resize-none"
                  placeholder="e.g. My clipper battery stopped holding a charge after two weeks. Can I get a replacement or a refund?"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Scissors className="w-4 h-4 text-brand-purple" />
                    Barber Consultation Brief
                  </h3>
                  <p className="text-xs text-slate-500">
                    Input client hair conditions, request style, or questions.
                  </p>
                </div>
                <textarea
                  value={clientRequest}
                  onChange={(e) => setClientRequest(e.target.value)}
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl bg-black/35 border border-white/5 text-sm text-slate-200 focus:outline-none focus:border-brand-purple transition-colors placeholder:text-slate-600 resize-none"
                  placeholder="e.g. Client has highly textured hair, wants a low fade skin drop, complains of intense bumps or skin irritation."
                />
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={isLoading || (activeTab === 'support' ? !customerIssue : !clientRequest)}
              className={`w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                activeTab === 'support' ? 'btn-glow-blue' : 'btn-glow-purple'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-inherit" />
                  Synthesizing Response...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-inherit" />
                  Generate Response
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output panel */}
        <div className="lg:col-span-7 flex flex-col h-full min-h-[420px]">
          <div className={`flex-1 rounded-2xl glass-panel border bg-gradient-to-b from-white/[0.01] to-transparent p-6 flex flex-col relative overflow-hidden ${
            activeTab === 'support' ? 'border-brand-blue/10' : 'border-brand-purple/10'
          }`}>
            {/* Glow Backlighting */}
            <div className={`absolute -top-1/4 -right-1/4 w-96 h-96 rounded-full blur-[80px] pointer-events-none ${
              activeTab === 'support' ? 'bg-brand-blue/10' : 'bg-brand-purple/10'
            }`} />

            <div className="flex justify-between items-center pb-4 border-b border-white/5 mb-4 z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Resolution Output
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
                      Copy Draft
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto max-h-[360px] pr-2 z-10">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full space-y-4 py-20">
                  <div className="relative w-14 h-14">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                    <div className={`absolute inset-0 rounded-full border-4 border-t-transparent animate-spin shadow-lg ${
                      activeTab === 'support' 
                        ? 'border-brand-blue shadow-[0_0_15px_rgba(0,212,255,0.5)]' 
                        : 'border-brand-purple shadow-[0_0_15px_rgba(124,58,237,0.5)]'
                    }`} />
                  </div>
                  <p className="text-xs text-slate-500 font-mono animate-pulse">
                    Analyzing input coordinates & brand parameters...
                  </p>
                </div>
              ) : aiOutput ? (
                <div className="space-y-1">
                  {renderMarkdown(aiOutput)}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-20 text-slate-600">
                  <HelpCircle className="w-10 h-10 mb-3 text-slate-700" />
                  <p className="text-sm font-semibold text-slate-500">Output Pending</p>
                  <p className="text-xs max-w-xs mt-1 text-slate-600">
                    Input details in the workspace box to the left, then click generate. The system will write a personalized reply matching customer brand tone.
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
