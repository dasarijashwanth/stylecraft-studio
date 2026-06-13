'use client';

import React, { useState } from 'react';
import { useToast } from '@/components/Toast';
import {
  Zap,
  Copy,
  Check,
  Loader2,
  Globe,
  Share2,
  Megaphone,
  ArrowRight,
  TrendingUp,
  Clock
} from 'lucide-react';

interface OutputData {
  websiteDesc: string;
  instaCaption: string;
  adHeadline: string;
  adCopy: string;
}

export default function ProductLaunchAssistant() {
  const { showToast } = useToast();

  // Input states with pre-filled default data
  const [productName, setProductName] = useState('X-Pro Cordless Clipper');
  const [keyFeatures, setKeyFeatures] = useState('long battery, quiet motor, precision blades');
  const [targetAudience, setTargetAudience] = useState('professional barbers');

  // UI States
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [output, setOutput] = useState<OutputData | null>(null);
  const [animateClass, setAnimateClass] = useState('opacity-0 translate-y-4');

  // Copy success indicator states
  const [copiedSection, setCopiedSection] = useState<'web' | 'insta' | 'ad' | null>(null);

  const handleGenerate = async () => {
    if (!productName.trim() || !keyFeatures.trim() || !targetAudience.trim()) {
      showToast('Please fill out all input fields.', 'error');
      return;
    }

    setIsLoading(true);
    setOutput(null);
    setAnimateClass('opacity-0 translate-y-4');
    setLoadingStep(0);

    // Simulate thinking steps
    const steps = [
      'Analyzing product specifications...',
      'Drafting website landing copy...',
      'Formulating Instagram caption & hashtags...',
      'Structuring ad headline & target positioning...',
      'Applying StyleCraft brand voice filters...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setLoadingStep(i);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }

    // Dynamic generation
    const name = productName.trim();
    const featuresList = keyFeatures.split(',').map(f => f.trim()).filter(f => f !== '');
    const audience = targetAudience.trim();

    // Features fallbacks
    const f1 = featuresList[0] || 'long battery';
    const f2 = featuresList[1] || 'quiet motor';
    const f3 = featuresList[2] || 'precision blades';

    const rand = (max: number) => Math.floor(Math.random() * max);

    // 1. Website Description - Paragraph 1 Options
    const web1Options = [
      `Introducing the all-new ${name}, engineered specifically for ${audience} who demand ultimate precision and control. Crafted with a premium chassis and an ergonomic balance that reduces wrist fatigue, this tool is designed to elevate the grooming ritual from a daily chore to an art form.`,
      `Behold the new standard of grooming excellence. The ${name} is engineered specifically for ${audience} who treat their style as a battlefield. Built with premium materials and custom weight balances, it feels like an extension of your own hand.`,
      `Unveiling the ${name}—a masterclass in ergonomic engineering and high-performance styling. Created to meet the relentless demands of ${audience}, it is designed to push the boundaries of style craft and precision.`
    ];

    // Website Description - Paragraph 2 Options
    const web2Options = [
      `At the core of the ${name} is a set of state-of-the-art ${f3} combined with a ${f2} that delivers raw, uninterrupted power without the noise. Whether you are performing bulk removal or detailing crisp line-ups, its advanced cooling design keeps the blades comfortable against the skin even during high-volume sessions.`,
      `Built for high-volume execution, the heart of the ${name} is its ${f2}. Paired with ultra-sharp ${f3}, it maintains peak blade speed and thermal stability, keeping cuts clean and the tool cool to the touch throughout the day.`,
      `This tool represents a synergy of raw power and silent operation. Featuring a supercharged ${f2} and micro-aligned ${f3}, it provides skin-close blending without the vibration or noise of traditional clippers.`
    ];

    // Website Description - Paragraph 3 Options
    const web3Options = [
      `Equipped with a ${f1} runtime, the ${name} guarantees that your station remains fully operational without constant charging. Experience the next generation of style craft tech and redefine what is possible in modern grooming.`,
      `Unshackle your creativity with a high-capacity lithium-ion pack providing a reliable ${f1}. It ensures your station is always ready for the next client without cord restrictions or interruptions.`,
      `Designed to meet the grueling schedule of busy shops, the advanced ${f1} configuration delivers consistent, fade-free voltage through every single cut.`
    ];

    // 2. Instagram Caption Options
    const instaCaptionOptions = [
      `Engineered for the hands that shape the culture. The all-new ${name} has arrived. Featuring a ${f1}, a ${f2}, and a set of ultra-sharp ${f3} that slice through any expectations with ease. 🚀💈🔥\n\nUpgrade your station today and feel the raw performance in every pass.`,
      `Zero excuses. Zero compromises. The ${name} is here to redefine precision. Built with a ${f2} and a ${f1} to keep your station running all day long. ⚡✂️💀\n\nDrop a comment if your station needs an upgrade.`,
      `Where precision meets pure power. The ${name} is officially out. Experience the whisper-quiet performance of its ${f2} and the durability of its ${f3}. 👑💈💈\n\nTap the bio link to secure yours before the drop sells out.`
    ];

    const hashtags = [
      `#${name.replace(/\s+/g, '')}`,
      `#StyleCraft`,
      `#GroomingInnovation`,
      `#${audience.replace(/\s+/g, '')}`,
      `#BarberLife`,
      `#SharpStyles`,
      `#ProGrooming`
    ].join(' ');

    // 3. Ad Headline + Copy Options
    const adOptions = [
      {
        headline: `OWN YOUR CRAFT WITH THE NEW ${name.toUpperCase()}`,
        copy: `Cut without limits. A ${f1} and a ${f2} give ${audience} the power to blend, fade, and line up with absolute accuracy. Tap shop to secure yours today.`
      },
      {
        headline: `THE NEXT EVOLUTION IN GROOMING: ${name.toUpperCase()}`,
        copy: `Designed for high-octane styling. The ${name} delivers professional-grade ${f3} backed by a ${f1}. Elevate your barbering game now.`
      },
      {
        headline: `DEATH TO THE CORDS. POWER TO THE CRAFT.`,
        copy: `Equipped with a ${f2} and a long-lasting ${f1}, the ${name} is the ultimate weapon for modern ${audience}. Shop the drop.`
      }
    ];

    const web1 = web1Options[rand(3)];
    const web2 = web2Options[rand(3)];
    const web3 = web3Options[rand(3)];
    const captionText = instaCaptionOptions[rand(3)];
    const adSelected = adOptions[rand(3)];

    setOutput({
      websiteDesc: `${web1}\n\n${web2}\n\n${web3}`,
      instaCaption: `${captionText}\n\n${hashtags}`,
      adHeadline: adSelected.headline,
      adCopy: adSelected.copy
    });

    setIsLoading(false);
    showToast('Launch content generated successfully!', 'success');

    // Trigger smooth slide + fade transition
    setTimeout(() => {
      setAnimateClass('opacity-100 translate-y-0 transition-all duration-700 ease-out');
    }, 50);
  };

  const handleCopy = (type: 'web' | 'insta' | 'ad', text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(type);
    showToast('Copied section to clipboard!', 'success');
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const loadingStepsText = [
    'Analyzing product specifications...',
    'Drafting website landing copy...',
    'Formulating Instagram caption & hashtags...',
    'Structuring ad headline & target positioning...',
    'Applying StyleCraft brand voice filters...'
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-display font-extrabold text-white flex items-center gap-2">
          <Zap className="w-6 h-6 text-brand-blue" /> Product Launch → Content in 60 Seconds
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Turn product ideas into ready-to-publish marketing content instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Input Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 border-b border-[#1E1E2E] pb-3">
              Product Specifications
            </h3>

            {/* Input: Product Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Product Name
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/35 border border-[#1E1E2E] text-sm text-slate-200 focus:outline-none focus:border-brand-blue transition-colors placeholder:text-slate-600"
                placeholder="e.g. X-Pro Cordless Clipper"
              />
            </div>

            {/* Input: Key Features */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Key Features
              </label>
              <textarea
                value={keyFeatures}
                onChange={(e) => setKeyFeatures(e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-black/35 border border-[#1E1E2E] text-sm text-slate-200 focus:outline-none focus:border-brand-blue transition-colors placeholder:text-slate-600 resize-none"
                placeholder="e.g. long battery, quiet motor, precision blades"
              />
            </div>

            {/* Input: Target Audience */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Target Audience
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/35 border border-[#1E1E2E] text-sm text-slate-200 focus:outline-none focus:border-brand-blue transition-colors placeholder:text-slate-600"
                placeholder="e.g. professional barbers"
              />
            </div>

            {/* Helper Note */}
            <div className="p-3.5 rounded-xl bg-black/20 border border-[#1E1E2E] text-[11px] text-slate-500 leading-relaxed">
              <strong className="text-slate-400">Example:</strong> X-Pro Cordless Clipper | long battery, quiet motor, precision blades | professional barbers
            </div>

            {/* Generate Button with Hover Glow */}
            <button
              onClick={handleGenerate}
              disabled={isLoading || !productName.trim()}
              className="w-full py-3.5 rounded-xl bg-brand-blue text-sm font-bold text-[#0A0A0F] flex items-center justify-center gap-2 cursor-pointer hover:shadow-[0_0_20px_rgba(93,202,165,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.03]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#0A0A0F]" />
                  Synthesizing Content...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 text-[#0A0A0F]" />
                  Generate Content
                </>
              )}
            </button>
          </div>

          {/* ROI Metric Analytics panel (Extra Section to demonstrate reductions) */}
          <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-blue" /> Team Efficiency Returns
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-black/20 rounded-xl border border-[#1E1E2E]">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Manual Writing</span>
                <span className="text-lg font-black text-slate-400 flex items-center gap-1 mt-0.5">
                  <Clock className="w-4 h-4 text-slate-500" /> 45-60m
                </span>
              </div>
              <div className="p-3 bg-brand-blue/5 rounded-xl border border-brand-blue/20">
                <span className="text-[10px] uppercase font-bold text-brand-blue block">AI Assistant</span>
                <span className="text-lg font-black text-brand-blue flex items-center gap-1 mt-0.5">
                  <Zap className="w-4 h-4" /> &lt;60s
                </span>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              <strong>Operational Goal:</strong> This assistant simplifies content creation workflows, compressing multiple hours of manual copy drafts down to a single automated generation, boosting asset output by over 95%.
            </p>
          </div>
        </div>

        {/* Right Side: Output Panel */}
        <div className="lg:col-span-7 space-y-6 min-h-[500px] flex flex-col">
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[#111118] border border-[#1E1E2E] rounded-2xl py-32">
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-slate-800/60" />
                <div className="absolute inset-0 rounded-full border-4 border-brand-blue border-t-transparent animate-spin" />
              </div>
              <p className="text-sm font-semibold text-slate-200">{loadingStepsText[loadingStep]}</p>
              <p className="text-xs text-slate-500 mt-2 font-mono">Step {loadingStep + 1} of 5</p>
            </div>
          ) : output ? (
            <div className={`space-y-6 ${animateClass}`}>
              {/* website description card */}
              <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-4">
                <div className="flex justify-between items-center border-b border-[#1E1E2E] pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-brand-blue" /> Website Product Description
                  </span>
                  <button
                    onClick={() => handleCopy('web', output.websiteDesc)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all bg-black/20 cursor-pointer"
                  >
                    {copiedSection === 'web' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-brand-blue" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="space-y-3">
                  {output.websiteDesc.split('\n\n').map((para, pIdx) => (
                    <p key={pIdx} className="text-sm text-slate-300 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              {/* Instagram Caption card */}
              <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-4">
                <div className="flex justify-between items-center border-b border-[#1E1E2E] pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-brand-blue" /> Instagram Caption
                  </span>
                  <button
                    onClick={() => handleCopy('insta', output.instaCaption)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all bg-black/20 cursor-pointer"
                  >
                    {copiedSection === 'insta' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-brand-blue" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-black/35 border border-[#1E1E2E] font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
                  {output.instaCaption}
                </div>
              </div>

              {/* Ad Headline + Copy card */}
              <div className="p-6 rounded-2xl bg-[#111118] border border-[#1E1E2E] space-y-4">
                <div className="flex justify-between items-center border-b border-[#1E1E2E] pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Megaphone className="w-4 h-4 text-brand-blue" /> Ad Campaign Headline & Copy
                  </span>
                  <button
                    onClick={() => handleCopy('ad', `${output.adHeadline}\n\n${output.adCopy}`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10 text-xs font-bold text-slate-400 hover:text-slate-200 transition-all bg-black/20 cursor-pointer"
                  >
                    {copiedSection === 'ad' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-brand-blue" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-black text-white tracking-wide border-l-2 border-brand-blue pl-3">
                    {output.adHeadline}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed pl-3">
                    {output.adCopy}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 bg-[#111118] border border-[#1E1E2E] rounded-2xl text-center py-32 text-slate-600">
              <Zap className="w-10 h-10 mb-3 text-slate-700 animate-pulse" />
              <p className="text-sm font-semibold text-slate-400">Launch Assets Pending</p>
              <p className="text-xs max-w-xs mt-1.5 text-slate-500 leading-relaxed">
                Fill out the product specifications on the left and trigger the AI assistant to instantly synthesize copy assets.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Quote Box Highlight */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-purple/10 via-black/10 to-brand-blue/10 border border-brand-purple/20 text-center relative overflow-hidden shadow-[0_0_30px_rgba(127,119,221,0.05)]">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] -z-10" />
        <span className="text-slate-100 text-sm md:text-base font-bold italic tracking-wide block">
          “Your marketing team can go from idea to launch-ready content in under a minute.”
        </span>
      </div>
    </div>
  );
}
