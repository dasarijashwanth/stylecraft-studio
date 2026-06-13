'use client';

import React, { useState } from 'react';
import { useToast } from '@/components/Toast';
import {
  BookOpen,
  Copy,
  Check,
  Search,
  Tag,
  Sparkles,
  Users,
  Cpu
} from 'lucide-react';

interface PromptItem {
  id: string;
  title: string;
  category: 'Marketing' | 'Customer Support' | 'Operations';
  text: string;
  desc: string;
}

const prompts: PromptItem[] = [
  // Marketing Prompts
  {
    id: 'm1',
    title: 'Product Drop Email Campaign',
    category: 'Marketing',
    desc: 'Generate high-conversion waitlist emails ahead of new product releases.',
    text: `You are StyleCraft's Lead Copywriter. Compose a sequence of 3 teaser emails for waitlist members ahead of our next gold-titanium clipper release. 
Tone: Edgy, premium, exclusive. 
Include: Subject line, product highlights, waitlist VIP discounts, and a call-to-action to secure early access.`
  },
  {
    id: 'm2',
    title: 'Instagram Influencer Outreach Brief',
    category: 'Marketing',
    desc: 'A copyable template to invite professional barbers for brand collaborations.',
    text: `Draft a professional yet street-smart Instagram DM outreach message targeting top-tier barbers (50k+ followers) to invite them into the StyleCraft Barber Ambassador Program.
Offer: Free Instinct Clipper kit + 15% affiliate discount code.
Tone: Bold, supportive of their craft.`
  },
  {
    id: 'm3',
    title: 'Product Review Response Outlines',
    category: 'Marketing',
    desc: 'A framework for replying to 5-star product reviews on retail channels.',
    text: `Compose 3 distinct, high-energy responses to customers leaving 5-star reviews on our new detailing trimmer. Reference StyleCraft's focus on engineering precision tools and thank them for being part of the barber community.`
  },
  {
    id: 'm4',
    title: 'TikTok Video Ad Script',
    category: 'Marketing',
    desc: 'Engaging short video ad scripts to capture barber and stylist attention.',
    text: `Write a high-energy 30-second TikTok video script promoting our Instinct Metal Clipper. Focus on the raw power of the Vector motor. Include a visual cue column, voiceover directions, on-screen caption texts, and suggest high-tempo background audio beats. Tone: Bold, streetwear, edgy.`
  },
  {
    id: 'm5',
    title: 'Black Friday Discount Newsletter',
    category: 'Marketing',
    desc: 'High-conversion newsletter copies targeting wholesale and retail clients.',
    text: `Draft an exclusive VIP newsletter copy announcing StyleCraft's annual Black Friday Flash Sale (30% off site-wide). Target audience: Professional barbers and stylists. Emphasize that stock is highly limited and shadow drops will close in 12 hours. Tone: Premium, urgent, bold.`
  },
  {
    id: 'm6',
    title: 'SEO Blog Outline for Fade Techniques',
    category: 'Marketing',
    desc: 'Blog layout maps focusing on clipper techniques and organic keyword indexing.',
    text: `Generate an SEO-optimized blog outline titled 'Mastering the Skin Taper: 5 Pro Tips with DLC Blades'. Include recommended H2/H3 headings, target keywords (skin fade, taper cut, DLC clipper blades, zero-gap calibration), and draft a 100-word introductory paragraph. Tone: Educational, expert, styling-focused.`
  },
  {
    id: 'm7',
    title: 'Pro Academy Partnership Pitch',
    category: 'Marketing',
    desc: 'Pitch supply partnerships to professional barbering academies.',
    text: `Draft a collaborative partnership email to a leading barbering academy. Pitch the supply of StyleCraft tools for student starter kits, co-branded masterclass seminars, and exclusive student tool discounts. Tone: Professional, authoritative, industry-supporting.`
  },
  {
    id: 'm8',
    title: 'Press Release for Saber IoT Shaver',
    category: 'Marketing',
    desc: 'Announce our launch of the world\'s first app-connected smart shaver.',
    text: `Write a formal press release announcing the release of the StyleCraft Saber IoT Shaver. Detail key innovation benchmarks: real-time blade temperature telemetry, speed profile configuration via app, and automatic zero-gap calibration. Include a quote block from our Lead Engineer. Tone: Innovative, corporate, premium.`
  },

  // Customer Support Prompts
  {
    id: 'c1',
    title: 'Defective Tool Replacement Guide',
    category: 'Customer Support',
    desc: 'Draft standard emails to ship replacement tools under warranty.',
    text: `Draft a standard support resolution email for a client requesting a replacement trimmer under our 1-year warranty. 
Include: Sympathetic opening, request for order details/serial number, instructions to print the prepaid label, and assurance of expedited shipping.`
  },
  {
    id: 'c2',
    title: 'Blade Heat Calibration Support',
    category: 'Customer Support',
    desc: 'Explain how to oil and calibrate clipper blades to prevent overheating.',
    text: `Write a helpful troubleshooting email explaining to a customer how to properly oil and align a clipper blade that is running hot. Explain that friction caused by lack of oil or incorrect tension is the primary cause, and outline 4 simple steps to fix it.`
  },
  {
    id: 'c3',
    title: 'Lost Shipment Resolution Protocol',
    category: 'Customer Support',
    desc: 'Resolve transit delays and carrier mistakes with proactive credit gestures.',
    text: `Draft a support email addressing a customer whose package has been marked as 'In Transit' with no carrier updates for 7 days. Offer to ship a priority replacement unit immediately, or issue a full refund, and include a shipping discount voucher code for future compensation. Tone: Empathetic, reassuring, professional.`
  },
  {
    id: 'c4',
    title: 'Sanitation & Sterilization Guide',
    category: 'Customer Support',
    desc: 'Provide instructional guides to clean and disinfect professional clippers.',
    text: `Write a detailed instructional email explaining proper sterilization protocols to a salon owner concerned about tool hygiene. Outline steps for hair removal, coolant spraying, anti-bacterial liquid dipping, and UV sanitation. Tone: Professional, safety-first, educational.`
  },
  {
    id: 'c5',
    title: 'Wholesale Account Application Help',
    category: 'Customer Support',
    desc: 'Reply to professional salons and distributors seeking commercial pricing.',
    text: `Compose an email response to a salon owner asking to open a wholesale commercial account. Explain the terms: $500 minimum order, validation of cosmetology license, and steps to register on our B2B portal. Attach wholesale catalog guidelines. Tone: Courteous, professional, B2B-focused.`
  },
  {
    id: 'c6',
    title: 'Billing Discrepancy Reconciliation',
    category: 'Customer Support',
    desc: 'Handle billing queries, duplicate charges, and payment gateway glitches.',
    text: `Draft an email responding to a customer who was double-charged on their online purchase. Explain that card pre-authorization holds sometimes duplicate on mobile banking apps but settle within 48 hours, and confirm that our merchant system has finalized only one capture. Tone: Reassuring, clear, transparent.`
  },
  {
    id: 'c7',
    title: 'Negative Review Recovery Response',
    category: 'Customer Support',
    desc: 'Draft public replies to poor reviews on public product boards.',
    text: `Write a public response to a 1-star product review complaining about clipper blade pulling. Apologize sincerely, suggest that blade misalignment during shipping may be the cause, and invite the reviewer to email support directly to receive a free replacement blade set. Tone: Polite, proactive, helpful.`
  },
  {
    id: 'c8',
    title: 'Out-of-Warranty Repair Support',
    category: 'Customer Support',
    desc: 'Support clients seeking repair services past their standard warranty term.',
    text: `Draft a reply to a customer seeking repair for a 3-year-old trimmer that fell and cracked its casing. Since it is out-of-warranty, offer a 20% loyalty discount code to buy a replacement tool, or provide links to buy spare replacement housing plates directly on our site. Tone: Respectful, helpful, accommodating.`
  },

  // Operations Prompts
  {
    id: 'o1',
    title: 'Stock Outage Alert Bulletin',
    category: 'Operations',
    desc: 'Write internal advisories for sales reps regarding inventory shortages.',
    text: `Write an internal slack bulletin from our Inventory Director informing sales managers that the gold-plated replacement blades are out of stock for 14 days due to shipping bottlenecks. 
Outline: Recommended fallback options (diamond DLC blades) and direct instructions on how to handle open orders.`
  },
  {
    id: 'o2',
    title: 'Barber Expo Logistics Checklist',
    category: 'Operations',
    desc: 'Plan layout requirements and team briefings for showcasing booths.',
    text: `You are StyleCraft's Events Manager. Create a comprehensive logistical checklist for setting up our showcase booth at the International Barber Expo. 
Sections: Booth branding, electricity requirements, demo station kits, aftercare display inventory, and staff rotation schedule.`
  },
  {
    id: 'o3',
    title: 'Daily Shop Cleaning Checklists',
    category: 'Operations',
    desc: 'Coordinate closing checklists and station cleaning schedules for juniors.',
    text: `Create a step-by-step cleaning checklist for the apprentice barber at shop closing. Include tasks: sweep hair pile bins, clean workstation mirrors, soak combs in Barbicide, clean hair traps, wipe cash desks, and place clippers on charging bases. Tone: Direct, structured, clean.`
  },
  {
    id: 'o4',
    title: 'Supplier Delay Action Plan',
    category: 'Operations',
    desc: 'Outline alternative operations when component deliveries are delayed.',
    text: `You are the Supply Chain Director. Draft an internal action plan addressing a 3-week delay in magnetic motor parts from our supplier. Outline: shifting manufacturing schedules to battery assemblies, adjusting marketing timelines for trimmers, and notifying distributors of new shipping ETA dates. Tone: Analytical, strategic, organized.`
  },
  {
    id: 'o5',
    title: 'Barber Onboarding Training Roster',
    category: 'Operations',
    desc: 'Establish weekly training agendas to onboard new barber staff.',
    text: `Create a 5-day training roster outline to onboard a new barber stylist. Daily topics: Day 1 - StyleCraft product orientation, Day 2 - Station setup & hygiene standards, Day 3 - Point of Sale (POS) & cashier systems, Day 4 - Client consultation techniques, Day 5 - Quality fade cut assessment. Tone: Structured, educational.`
  },
  {
    id: 'o6',
    title: 'Emergency Shop Evacuation Guide',
    category: 'Operations',
    desc: 'Draft fire drill rules, safety checklists, and evacuation rosters.',
    text: `Draft a standard operating procedure (SOP) bulletin detailing emergency evacuation steps for our barbershop. Cover: location of fire extinguishers, exit pathways, role of shift manager in securing cash tills, muster assembly points, and emergency contact lists. Tone: Concise, safety-first, authoritative.`
  },
  {
    id: 'o7',
    title: 'Annual Wholesale Pricing Review',
    category: 'Operations',
    desc: 'Review volume-discount structures and credit account terms.',
    text: `Draft a memo reviewing pricing terms for our domestic wholesale distributors. Compare volume-discount tiers (100 units vs 500 units), outline terms for credit accounts (Net-30), and request feedback on increasing freight shipping allowances. Tone: Professional, structured, analytical.`
  },
  {
    id: 'o8',
    title: 'Quarterly Performance Assessment',
    category: 'Operations',
    desc: 'Assess apprentice technical skills, hygiene, and upsell numbers.',
    text: `You are the Lead Shop Master. Create a quarterly review assessment template for junior stylists. Metrics to evaluate: styling speed, zero-gap blade execution, sanitation compliance, client retention rates, and retail product upsell volumes. Tone: Constructive, professional, balanced.`
  }
];

export default function PromptLibrary() {
  const { showToast } = useToast();
  const [activeCategory, setActiveCategory] = useState<'All' | 'Marketing' | 'Customer Support' | 'Operations'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast('Prompt copied to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPrompts = prompts.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Marketing':
        return 'text-brand-purple bg-brand-purple/10 border-brand-purple/20';
      case 'Customer Support':
        return 'text-brand-blue bg-cyan-500/10 border-brand-blue/20';
      case 'Operations':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default:
        return 'text-slate-400 bg-slate-800/10 border-slate-700/20';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Title Header */}
      <div>
        <h2 className="text-2xl font-display font-extrabold text-white flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-brand-purple" /> Prompt Library
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Access verified, brand-compliant prompt blueprints to run inside StyleCraft models or external interfaces.
        </p>
      </div>

      {/* Controls: Category Filter + Search Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Category Buttons */}
        <div className="flex flex-wrap gap-2">
          {['All', 'Marketing', 'Customer Support', 'Operations'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                activeCategory === cat
                  ? 'bg-brand-purple/20 border-brand-purple text-white shadow-[0_0_10px_rgba(124,58,237,0.15)]'
                  : 'border-white/5 bg-black/20 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search prompts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/35 border border-white/5 text-xs text-slate-200 focus:outline-none focus:border-brand-purple transition-colors placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* Grid of Prompt Cards */}
      {filteredPrompts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPrompts.map((prompt) => (
            <div
              key={prompt.id}
              className="p-6 rounded-2xl glass-panel border border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent flex flex-col justify-between hover:border-brand-purple/30 transition-all duration-300 card-glow group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getCategoryColor(prompt.category)}`}>
                    {prompt.category}
                  </span>
                  <button
                    onClick={() => handleCopy(prompt.id, prompt.text)}
                    className="p-2 rounded-xl bg-black/40 border border-white/5 hover:border-brand-purple/30 hover:text-white transition-all text-slate-400 cursor-pointer"
                    title="Copy Prompt"
                  >
                    {copiedId === prompt.id ? (
                      <Check className="w-4 h-4 text-brand-blue" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-100 group-hover:text-white transition-colors">
                    {prompt.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {prompt.desc}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-black/35 border border-white/5 font-mono text-[11px] text-slate-400 overflow-x-auto select-all max-h-[140px] whitespace-pre-wrap leading-relaxed">
                  {prompt.text}
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-slate-600 font-bold uppercase tracking-widest pt-4 border-t border-white/5 mt-4">
                <Tag className="w-3.5 h-3.5" /> Prompt Ready
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-2xl glass-panel border border-white/5 text-center text-slate-500 py-24">
          <BookOpen className="w-12 h-12 text-slate-700 mx-auto mb-3" />
          <p className="font-semibold text-slate-400">No prompts found</p>
          <p className="text-xs text-slate-600 max-w-xs mx-auto mt-1">
            Try adjusting your search terms or category filters to find the required templates.
          </p>
        </div>
      )}
    </div>
  );
}
