'use client';

import React, { useState } from 'react';
import { generateAIResponse, stripMarkdown } from '@/utils/aiService';
import { useToast } from '@/components/Toast';
import {
  Cpu,
  Send,
  Loader2,
  Copy,
  Check,
  Zap,
  Activity,
  ArrowRight
} from 'lucide-react';

export default function WorkflowRecommender() {
  const { showToast } = useToast();
  const [dailyTask, setDailyTask] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [aiOutput, setAiOutput] = useState('');
  const [extractedPrompt, setExtractedPrompt] = useState('');

  const handleGenerate = async () => {
    if (!dailyTask.trim()) return;
    setIsLoading(true);
    setAiOutput('');
    setExtractedPrompt('');
    setCopiedReport(false);
    setCopiedPrompt(false);

    try {
      const response = await generateAIResponse(dailyTask, 'workflow-recommender');
      if (response.success) {
        setAiOutput(response.output);
        
        // Extract the prompt inside the codeblock (```text ... ```)
        const promptMatch = response.output.match(/```text\n([\s\S]*?)```/);
        if (promptMatch && promptMatch[1]) {
          setExtractedPrompt(promptMatch[1].trim());
        }
        showToast('Workflow optimized successfully!', 'success');
      } else {
        showToast('Failed to optimize workflow.', 'error');
      }
    } catch (error) {
      showToast('An error occurred during workflow analysis.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyReport = () => {
    if (!aiOutput) return;
    navigator.clipboard.writeText(stripMarkdown(aiOutput));
    setCopiedReport(true);
    showToast('Copied clean recommendation!', 'success');
    setTimeout(() => setCopiedReport(false), 2000);
  };

  const handleCopyPrompt = () => {
    if (!extractedPrompt) return;
    navigator.clipboard.writeText(extractedPrompt);
    setCopiedPrompt(true);
    showToast('Copied ready-to-use prompt!', 'success');
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  // Custom markdown renderer
  const renderMarkdown = (text: string) => {
    if (!text) return null;
    return text.split('\n').map((line, idx) => {
      // Headers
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
      // Highlighted stats
      if (line.startsWith('*   **Net Daily Savings:**') || line.includes('Net Daily Savings:')) {
        return (
          <div key={idx} className="p-4 rounded-xl border border-brand-purple/20 bg-brand-purple/10 flex items-center justify-between my-4 shadow-[0_0_15px_rgba(124,58,237,0.1)]">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-brand-purple animate-bounce" />
              <span className="text-sm font-semibold text-slate-100">Daily Efficiency Return</span>
            </div>
            <span className="text-sm font-black text-brand-purple font-mono">
              {line.replace(/\*|#|\*/g, '').replace('Net Daily Savings:', '').trim()}
            </span>
          </div>
        );
      }
      // Bullet lists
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
      // Hide the code block because we render it separately with a custom copy action
      if (line.startsWith('```')) return null;
      if (extractedPrompt && line.includes(extractedPrompt.split('\n')[0])) return null;
      if (extractedPrompt && line.includes(extractedPrompt.split('\n')[1] || '---')) return null;
      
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
          <Cpu className="w-6 h-6 text-brand-blue" /> Workflow Recommender
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Input your daily work activities and bottlenecks to extract customized AI recipes, template prompts, and net time savings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Panel Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                What do you do daily?
              </label>
              <textarea
                value={dailyTask}
                onChange={(e) => setDailyTask(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-black/35 border border-[#1E1E2E] text-sm text-slate-200 focus:outline-none focus:border-brand-blue transition-colors placeholder:text-slate-600 resize-none"
                placeholder="e.g. I spend 2 hours writing marketing emails, checking inventory stock levels, and replying to customer questions..."
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !dailyTask.trim()}
              className="w-full py-3.5 rounded-xl btn-glow-blue text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-900" />
                  Analyzing Work Flows...
                </>
              ) : (
                <>
                  <Activity className="w-4 h-4 text-slate-900" />
                  Optimize Daily Tasks
                </>
              )}
            </button>
          </div>

          {/* Quick Examples Card */}
          <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Select Common Tasks
            </h4>
            <div className="flex flex-col gap-2 max-h-[285px] overflow-y-auto pr-1">
              {[
                'Writing shop newsletters and checking inventory',
                'Replying to customer refund queries and reviews',
                'Scheduling barber hours and styling lessons',
                'Drafting Instagram campaigns for Instinct trimmer launch',
                'Creating blade oil maintenance checklists for staff',
                'Formulating upsell scripts for hair styling waxes',
                'Reviewing product defect emails and return policies',
                'Generating daily shift checkouts and cash balances'
              ].map((ex) => (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setDailyTask(ex)}
                  className="p-3 text-left rounded-xl border border-[#1E1E2E] bg-black/20 hover:border-brand-purple hover:bg-white/[0.02] transition-all text-xs text-slate-300 flex items-center justify-between group cursor-pointer hover-scale animate-fade-in"
                >
                  <span className="truncate pr-4">{ex}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-brand-purple transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Output Panel Column */}
        <div className="lg:col-span-7 flex flex-col h-full min-h-[480px]">
          <div className="flex-1 rounded-2xl bg-[#111118] border border-[#1E1E2E] p-6 flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-center pb-4 border-b border-[#1E1E2E] mb-4 z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Recommended AI Recipe
              </span>
              {aiOutput && (
                <button
                  onClick={handleCopyReport}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all bg-black/20"
                >
                  {copiedReport ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-brand-blue" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Recipe
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto max-h-[420px] pr-2 z-10 space-y-4">
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-full space-y-4 py-24">
                  <div className="relative w-14 h-14">
                    <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
                    <div className="absolute inset-0 rounded-full border-4 border-brand-blue border-t-transparent animate-spin shadow-[0_0_15px_rgba(0,212,255,0.5)]" />
                  </div>
                  <p className="text-xs text-slate-500 font-mono animate-pulse">
                    Calculating time save rates & model benchmarks...
                  </p>
                </div>
              ) : aiOutput ? (
                <div className="space-y-4">
                  {renderMarkdown(aiOutput)}

                  {extractedPrompt && (
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                          Extracted AI Prompt Template
                        </h4>
                        <button
                          onClick={handleCopyPrompt}
                          className="flex items-center gap-1 px-2 py-1 rounded bg-brand-blue/10 hover:bg-brand-blue/20 text-[10px] font-bold text-brand-blue border border-brand-blue/20 transition-all"
                        >
                          {copiedPrompt ? (
                            <>
                              <Check className="w-3 h-3" />
                              Copied Prompt!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copy Prompt
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 rounded-xl bg-black/45 border border-white/5 text-xs text-slate-300 overflow-x-auto whitespace-pre-wrap leading-relaxed font-mono">
                        {extractedPrompt}
                      </pre>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-24 text-slate-600">
                  <Cpu className="w-10 h-10 mb-3 text-slate-700" />
                  <p className="text-sm font-semibold text-slate-500">Analysis Pending</p>
                  <p className="text-xs max-w-xs mt-1 text-slate-600">
                    Input your daily routines on the left. The studio's recommender engine will extract automated prompts and evaluate saved hours.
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
