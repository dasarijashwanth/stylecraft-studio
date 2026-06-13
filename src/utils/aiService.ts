/**
 * StyleCraft AI Studio - AI Service
 * Custom brand-aligned AI content generator.
 */

export interface AIResponse {
  success: boolean;
  output: string;
  timestamp: string;
}

// Helper to delay execution (simulates network latency for the spinner)
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to sanitize and format the user's action phrase for prompts
function cleanActionPhrase(prompt: string): string {
  let p = prompt.trim();
  // Remove starting verbs like "I want to", "automate", etc.
  p = p.replace(/^(?:i want to|automate|help me with|please help me|daily task of|task:|i spend \d+(?:\.\d+)?\s*(?:hours?|hrs?|mins?|minutes?)\s*(?:on|doing|writing|replying|scheduling|creating|formulating|reviewing|generating|checking)?)\s+/i, '');
  // Capitalize first letter
  if (p.length > 0) {
    p = p.charAt(0).toUpperCase() + p.slice(1);
  }
  if (p.length > 70) {
    p = p.slice(0, 67) + '...';
  }
  return p;
}

export async function generateAIResponse(
  prompt: string,
  category: 'brand-content' | 'customer-barber' | 'product-innovation' | 'workflow-recommender',
  options?: {
    tool?: string;
    tone?: string;
    productName?: string;
    targetAudience?: string;
  }
): Promise<AIResponse> {
  // Simulate 1.2 second latency for thinking
  await delay(1200);

  const cleanPrompt = prompt.trim();
  const tone = options?.tone || 'Edgy';
  const productName = options?.productName || 'StyleCraft Precision Trimmer';
  const tool = options?.tool || '';

  let output = '';

  // 1. BRAND CONTENT GENERATORS
  if (category === 'brand-content') {
    if (tool === 'product-desc') {
      if (tone === 'Edgy') {
        output = `### ⚡ THE EDGE SERIES: **${productName.toUpperCase()}**

**TAGLINE:** *Defy Conformity. Sculpt Your Identity.*

---

#### 💀 THE MANIFESTO
Forget the old rules. The **${productName}** is engineered for those who treat their style as a battlefield. We didn't build this for safe styles; we built it to push boundaries. 

#### 🔋 RAW SPECIFICATIONS & IMPACT
*   **Black Diamond Carbon DLC Blades:** Stays cooler, rust-free, and sharp enough to slice through any expectations.
*   **9000 RPM Supercharged Magnetic Motor:** Raw, uninterrupted power that makes bulk removal look like child's play.
*   **Aggressive Ergos:** Textured matte-black rubberized grip designed to handle high-octane cutting sessions without slipping.

> "A middle finger to average grooming. It's fast, raw, and unapologetically clean." — *Rebel Barber Syndicate*
`;
      } else if (tone === 'Barber Professional') {
        output = `### 💈 MASTER CRAFT: **${productName.toUpperCase()}**

**TAGLINE:** *Precision in Every Pass. Performance for Every Professional.*

---

#### 📐 PRO-GRADE PERFORMANCE
The **${productName}** is built to stand up to the extreme demands of high-volume barbershops. Engineered with a balanced weight ratio and precision blades, it guarantees crisp lines and flawless blending.

#### ⚙️ PROFESSIONAL SPECIFICATIONS
*   **Fully Adjustable Zero-Gap Blade:** Achieve true skin-close results and ultra-sharp line-ups with micro-precision.
*   **Lithium-Ion Run Time:** Delivering 120 minutes of continuous cordless runtime with a rapid charging base.
*   **Brushless High-Torque Motor:** Operates at peak efficiency with lower noise and vibration, perfect for all-day comfort.

*Includes: 8 Premium magnetic guards (1/16” to 3/4”), charging stand, cleaning kit, and blade cover.*
`;
      } else { // Premium Luxury
        output = `### 👑 THE OPULENCE COLLECTION: **${productName.toUpperCase()}**

**TAGLINE:** *The Art of Personal Refinement.*

---

#### 🌟 THE RITUAL
Elevate the daily routine from a chore to a masterpiece. Crafted with polished metallic highlights and a whisper-quiet motor, the **${productName}** delivers luxury that is felt as much as it is seen.

#### ✨ LUXURY CHARACTERISTICS
*   **24K Gold Titanium Blades:** Hypoallergenic, skin-friendly, and meticulously aligned to offer a sensory-rich, irritation-free shave.
*   **Whisper-Quiet WhisperTech™ Engine:** Calibrated to reduce auditory fatigue, creating a serene, spa-like atmosphere in your master bath.
*   **Ergonomic Balanced Weighting:** Formed to rest effortlessly in the hand, finished with hand-polished chrome styling elements.
`;
      }
    } else if (tool === 'social-media') {
      const hashtags = tone === 'Edgy' 
        ? '#StyleCraftAI #EdgyStyle #BarberRebellion #StreetwearStyle #GroomingWeapon' 
        : tone === 'Barber Professional' 
        ? '#BarberLife #FadeMaster #StyleCraftPro #BarberEducation #PrecisionGrooming'
        : '#LuxuryGrooming #PremiumGrooming #ModernGentleman #RefinedStyle #StyleCraftStudio';

      output = `### 📱 MULTI-CHANNEL SOCIAL CAMPAIGN: **${productName}**
**Tone:** \`${tone}\`

---

#### 📸 INSTAGRAM POST
**Visual Idea:** High-contrast macro shot of the product blade with neon purple backlighting, casting dramatic shadows.
**Caption:**
${tone === 'Edgy' 
  ? `No permission asked. No compromises made. The ${productName} has arrived. Engineered with Black Diamond Carbon blades to carve your own path. ⚡`
  : tone === 'Barber Professional'
  ? `Upgrade your station. Elevate your craft. The ${productName} delivers 9000 RPM of pure power with zero-gap precision. See why master barbers are making the switch. 💈`
  : `The art of refinement, redefined. The ${productName} brings 24K Gold Titanium precision straight to your hands. Elevate your daily ritual. 👑`}

${hashtags}

---

#### 🎵 TIKTOK / REELS VIDEO BLUEPRINT
**Hook (0-3s):** Close up of product powering on, showing the neon glow effect, with a heavy bass-drop audio.
**On-Screen Text:** "The last grooming tool you'll ever buy."
**Voiceover Script:**
*"They said a clipper is just a clipper. Then we built this. ${productName}. Zero-gap accuracy, crazy battery life, and a motor that doesn't quit. Click the link to secure yours before they sell out."*
**CTA:** "Tap shop below for early-access pricing."
`;
    } else if (tool === 'launch-campaign') {
      output = `### 🚀 CAMPAIGN PLAN: **THE "${productName.toUpperCase()}" REVOLUTION**
**Target Tone:** \`${tone}\`

---

#### 🎯 STRATEGIC OVERVIEW
Launch a multi-tiered narrative-driven campaign centered on the theme: **"Own Your Craft."** We will target premium retail platforms and top-tier barbershops concurrently.

#### 📅 PHASED ROLLOUT PLAN

| Phase | Timeline | Primary Objective | Key Deliverable |
| :--- | :--- | :--- | :--- |
| **Phase 1: The Shadow Drop** | Weeks 1-2 | Build mystery & signups | 15-second cinematic teasers showing hints of the glowing neon chassis. |
| **Phase 2: Pro Validation** | Weeks 3-4 | Proof of performance | Send advance kits to 100 top global barbers for video reviews and fade tests. |
| **Phase 3: The Drop Day** | Week 5 | Convert interest to sales | Live-stream launch event with exclusive discount codes valid for 2 hours only. |

#### 📣 CAMPAIGN SLOGANS
1.  *"Your Face. Your Rules."* (Edgy)
2.  *"Where Precision Meets Performance."* (Barber Professional)
3.  *"An Indulgence, Not a Routine."* (Premium Luxury)
`;
    }
  }

  // 2. CUSTOMER & BARBER AI
  else if (category === 'customer-barber') {
    if (tool === 'customer-support') {
      const lowerPrompt = cleanPrompt.toLowerCase();
      
      // 1. Shipping & Logistics
      if (
        lowerPrompt.includes('ship') || 
        lowerPrompt.includes('deliv') || 
        lowerPrompt.includes('delay') || 
        lowerPrompt.includes('track') || 
        lowerPrompt.includes('receiv') ||
        lowerPrompt.includes('order') ||
        lowerPrompt.includes('transit') ||
        lowerPrompt.includes('lost') ||
        lowerPrompt.includes('where is') ||
        lowerPrompt.includes('wait')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Shipping & Logistics)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for contacting StyleCraft Support regarding your shipping query. I apologize for the delay and any inconvenience this logistics hold has caused.

**Here is the resolution for your request:**
1.  **Tracking Update:** Our logistics team has checked your shipment. The package is currently at the local carrier facility and is scheduled for final delivery within the next 48 hours.
2.  **Expedited Priority:** We have flagged your order as a priority shipment to expedite final delivery.
3.  **Appreciation Voucher:** To make up for this shipping delay, please accept a 15% discount voucher (\`STYLERECOVERY15\`) for your next purchase on our store.

We are tracking this order closely and will notify you as soon as it is out for delivery.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      } 
      // 2. Refunds & Returns
      else if (
        lowerPrompt.includes('refund') || 
        lowerPrompt.includes('return') || 
        lowerPrompt.includes('cancel') || 
        lowerPrompt.includes('money') ||
        lowerPrompt.includes('exchange') ||
        lowerPrompt.includes('bought') ||
        lowerPrompt.includes('purchase') ||
        lowerPrompt.includes('back')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Refunds & Returns)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for reaching out to StyleCraft Support. We are sorry to hear that you wish to request a return/refund, but we are fully committed to making this process smooth for you.

**Here is the resolution for your request:**
1.  **Return Procedure:** We have initiated a return request for your order. A prepaid shipping label has been generated and sent to your email.
2.  **Refund Processing:** Once the carrier scans your return package, we will process a full refund back to your original method of payment (takes 3-5 business days).
3.  **Store Credit Option:** If you prefer, we can issue an immediate store credit equivalent to 110% of your order value to spend on other tools.

Please pack the unit securely and use the attached shipping label.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      } 
      // 3. Maintenance & Setup
      else if (
        lowerPrompt.includes('how') || 
        lowerPrompt.includes('oil') || 
        lowerPrompt.includes('align') || 
        lowerPrompt.includes('maintenance') || 
        lowerPrompt.includes('hot') || 
        lowerPrompt.includes('calibrat') ||
        lowerPrompt.includes('clean') ||
        lowerPrompt.includes('screw') ||
        lowerPrompt.includes('noise') ||
        lowerPrompt.includes('loud') ||
        lowerPrompt.includes('buzz')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Tool Maintenance & Setup)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for reaching out to StyleCraft Technical Support. Maintaining your tools ensures maximum performance and extends the lifespan of the precision blades.

**Here is the resolution for your request:**
1.  **Blade Oiling:** Apply 2-3 drops of StyleCraft blade oil between the teeth of the moving blade and the stationary blade after every 3 cuts. Run the machine for 5 seconds to distribute.
2.  **Alignment Screws:** Ensure the tension screw is snugly tightened but not over-cranked. Over-tightening will restrict the motor, while loose screws will cause blade rattle.
3.  **Cleaning Routine:** Use the styling brush to clean hair debris out of the pocket before applying any sanitation spray.

Let us know if you require a step-by-step video guide for blade calibration!

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      } 
      // 4. Product Defect / Performance
      else if (
        lowerPrompt.includes('broken') ||
        lowerPrompt.includes('defect') ||
        lowerPrompt.includes('damage') ||
        lowerPrompt.includes('charg') ||
        lowerPrompt.includes('battery') ||
        lowerPrompt.includes('power') ||
        lowerPrompt.includes('turn on') ||
        lowerPrompt.includes('work') ||
        lowerPrompt.includes('crack') ||
        lowerPrompt.includes('pull') ||
        lowerPrompt.includes('cut') ||
        lowerPrompt.includes('blade') ||
        lowerPrompt.includes('stop')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Product Performance & Defect)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for contacting StyleCraft Support. We pride ourselves on engineering tools that exceed expectations, and I apologize that your experience hasn't reflected that standard.

**Here is the resolution for your request:**
1.  **Direct Replacement:** We are processing a priority shipping order for a brand-new replacement unit. You will receive tracking coordinates within 24 hours.
2.  **Return Shipping:** We have attached a prepaid return shipping label to this email. Please place the original item in any box and drop it off at your nearest shipping center.
3.  **Appreciation Credit:** As a gesture of our appreciation for your patience, we have credited a $20 voucher code (\`STYLECARE20\`) to your account, applicable on any future blade replacement or grooming accessories.

We stand by our craft, and we will make this right.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      }
      // 5. Warranty & Coverage
      else if (
        lowerPrompt.includes('warranty') || 
        lowerPrompt.includes('guarant') || 
        lowerPrompt.includes('policy') || 
        lowerPrompt.includes('cover')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Warranty & Coverage)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for reaching out to StyleCraft Support regarding our warranty policies. We stand behind the quality of our craftsmanship and engineering.

**Here is the resolution for your request:**
1.  **Warranty Term:** All StyleCraft professional tools are covered by a 1-Year Limited Warranty starting from the date of purchase, protecting against manufacturer defects in materials or workmanship.
2.  **Exclusions:** Please note that the warranty does not cover normal wear-and-tear of blades, cord damage due to drops, or unauthorized repairs/modifications.
3.  **Claim Activation:** To activate a claim, please reply with your **proof of purchase (receipt)** and a **photo/video of the issue**. We will review it within 24 hours.

We will do everything we can to keep your station fully operational.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      }
      // 6. Wholesale & Barber Partner Network
      else if (
        lowerPrompt.includes('wholesale') || 
        lowerPrompt.includes('bulk') || 
        lowerPrompt.includes('distrib') || 
        lowerPrompt.includes('partner') ||
        lowerPrompt.includes('ambassador') ||
        lowerPrompt.includes('salon') ||
        lowerPrompt.includes('barbershop') ||
        lowerPrompt.includes('affiliat')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Wholesale & Barber Partner Network)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for your interest in collaborating with StyleCraft. We are proud to supply top-tier barbershops and distributors worldwide.

**Here is the resolution for your request:**
1.  **Wholesale Account:** To open a commercial wholesale account, we require a minimum opening order of $500 and a valid Cosmetology/Barber License or Retail Sales Tax Permit.
2.  **Barber Ambassador Program:** We review applications quarterly. If you have active social channels, you can apply online to receive free tool releases and affiliate commission links.
3.  **Next Steps:** Please reply with your business name, location, and professional license number so we can forward you our wholesale product catalog.

Let's build something exceptional together.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      }
      // 7. Discounts & Promo Codes
      else if (
        lowerPrompt.includes('discount') || 
        lowerPrompt.includes('promo') || 
        lowerPrompt.includes('coupon') || 
        lowerPrompt.includes('code') ||
        lowerPrompt.includes('deal') ||
        lowerPrompt.includes('sale') ||
        lowerPrompt.includes('offer')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Discounts & Promotions)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for choosing StyleCraft. We love welcoming new professionals and style enthusiasts to our community.

**Here is the resolution for your request:**
1.  **Welcome Code:** As a thank you for reaching out, you can use coupon code \`STYLEFIRST10\` at checkout for 10% off your first order of tools or blades.
2.  **Barber Pro Pricing:** If you are a licensed barber or student, please register on our Barber Portal to unlock permanent professional discounts on all products.
3.  **Newsletter Sign Up:** Make sure you are signed up for our mailing list to receive notifications about our exclusive shadow drops and flash sales.

We look forward to equipping you with our precision tools.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      }
      // 8. Authenticity & Anti-Counterfeit
      else if (
        lowerPrompt.includes('fake') || 
        lowerPrompt.includes('counterfeit') || 
        lowerPrompt.includes('authentic') || 
        lowerPrompt.includes('real') ||
        lowerPrompt.includes('clone') ||
        lowerPrompt.includes('verify') ||
        lowerPrompt.includes('original')
      ) {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Product Authenticity & Verification)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for raising this query. Due to the high demand for StyleCraft tools, counterfeit products have appeared on unauthorized third-party marketplaces.

**Here is the resolution for your request:**
1.  **Authorized Channels:** Authenticity is only guaranteed if purchased directly from our site or our network of authorized distributors. Beware of unverified sellers on eBay or Amazon.
2.  **Packaging Hologram:** Genuine StyleCraft packaging features a holographic security label and a unique serial number printed on the bottom of the box and the trimmer chassis.
3.  **Verification Check:** Please reply with a close-up photo of the product serial number and your vendor details. We will cross-reference them with our database.

We appreciate you helping us protect the integrity of our craft.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      }
      // 9. Default General Inquiry
      else {
        output = `### 💬 CUSTOMER CX TEAM REPLY (Topic: Customer Support Inquiry)

**Context/Issue:** "${cleanPrompt}"

---

**Dear Customer,**

Thank you for contacting StyleCraft Support. We have received your query and are eager to assist you.

**Here is the status of your request:**
1.  **Ticket Review:** We have logged your request regarding your message under Ticket ID \`#SC-${Math.floor(100000 + Math.random() * 900000)}\`.
2.  **Agent Assignment:** A Client Care Specialist from our department has been assigned to research your request.
3.  **Next Steps:** We will review your account history and get back to you with a resolution outline within 4 to 8 hours.

If you have any order details or serial numbers, please feel free to reply with them directly.

**Stay Sharp,**
*StyleCraft Client Care Specialist*
`;
      }
    } else if (tool === 'barber-comm') {
      const lowerPrompt = cleanPrompt.toLowerCase();
      if (lowerPrompt.includes('sensitive') || lowerPrompt.includes('bump') || lowerPrompt.includes('skin') || lowerPrompt.includes('irritation')) {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Sensitive Skin & Fades)

**Client Request:** "${cleanPrompt}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"For your skin sensitivity, I'm going to perform a high-taper skin fade using a custom zero-gap detailer. Standard steel blades can scratch the skin, but we'll use a Diamond-Like Carbon (DLC) blade which stays cool and is hypoallergenic. This prevents razor bumps while ensuring we get that clean, sharp transition you're looking for."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Instinct Metal Clipper with Vector Motor**
    *   *Why:* The Vector motor adjusts torque automatically depending on hair density, ensuring no pulling or snagging.
*   **The Product:** **StyleCraft Aftershave Calm Gel (Menthol & Tea Tree)**
    *   *Why:* Crucial for soothing follicles post-fade. Tell them: *"This keeps the skin cool and keeps redness away before you even walk out the shop. I have a bottle here for $18 if you want to add it to your daily routine."*
`;
      } else if (lowerPrompt.includes('curly') || lowerPrompt.includes('thick') || lowerPrompt.includes('coarse') || lowerPrompt.includes('volume')) {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Thick / Textured Hair)

**Client Request:** "${cleanPrompt}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"With your thick, textured hair, the key is structured bulk removal. I'm going to use high-torque clippers with magnetic guards to create a smooth, gradual fade without pulling. We will structure the top to emphasize natural curl definition while removing weight from the sides."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Saber Brushless Clipper**
    *   *Why:* High-speed brushless motor slices through thick bulk effortlessly without clogging.
*   **The Product:** **StyleCraft Gold Styling Wax (Flexible Hold)**
    *   *Why:* Excellent for texturizing curls and adding medium-weight sheen without leaving flaky residue.
`;
      } else if (lowerPrompt.includes('beard') || lowerPrompt.includes('trim') || lowerPrompt.includes('mustache') || lowerPrompt.includes('shave')) {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Beard Grooming & Styling)

**Client Request:** "${cleanPrompt}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"To define your beard line, I'll carve out the cheek lines and neck taper using an ultra-sharp detailing trimmer. We will keep the mustache trimmed above the lip and finish with a hot towel beard oil treatment to soften the bristles and nourish the skin underneath."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Instinct Trimmer**
    *   *Why:* Rear housing visibility and modular blades make it perfect for absolute precision beard detailing.
*   **The Product:** **StyleCraft Sandalwood Infused Beard Oil**
    *   *Why:* Softens coarse whiskers, controls frizz, and moisturizes the dry skin below the beard line.
`;
      } else if (
        lowerPrompt.includes('thin') || 
        lowerPrompt.includes('bald') || 
        lowerPrompt.includes('loss') || 
        lowerPrompt.includes('recede') || 
        lowerPrompt.includes('hairline') || 
        lowerPrompt.includes('fine')
      ) {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Thinning Hair & Density)

**Client Request:** "${cleanPrompt}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"To handle thinning areas and create a denser profile, we will run a clean taper fade on the sides. Keeping the sides tight visually weights the top, giving the illusion of more volume. We will texturize the top with slide-cutting to build lift and avoid heavy lay-down styles."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Saber Brushless Clipper**
    *   *Why:* Features silent brushless motor technology and slim DLC blades that glide through fine hairs without any snagging or tugging.
*   **The Product:** **StyleCraft Thickening Matte Clay (Strong Hold)**
    *   *Why:* Instantly expands hair diameter, adds texture, and delivers a clean matte finish that hides scalp visibility.
`;
      } else if (
        lowerPrompt.includes('dye') || 
        lowerPrompt.includes('color') || 
        lowerPrompt.includes('gray') || 
        lowerPrompt.includes('grey') || 
        lowerPrompt.includes('blackout') || 
        lowerPrompt.includes('tint')
      ) {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Beard Coloring & Gray Blending)

**Client Request:** "${cleanPrompt}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"We will apply a custom semi-permanent gray blending tint to restore natural depth to your beard. After the dye sets, I will outline the cheeks and jawline with a micro-precision trimmer to create that sharp, clean profile that emphasizes the blackout effect."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Instinct Trimmer with Vector Motor**
    *   *Why:* Delivers 9,500 strokes per minute, giving laser-sharp lines required to detail dyed beards without skin-scraping.
*   **The Product:** **StyleCraft Tint Lock Conditioning Balm**
    *   *Why:* Locks in color pigments, hydrates dry beard bristles, and prevents dye-induced skin irritation.
`;
      } else if (
        lowerPrompt.includes('kid') || 
        lowerPrompt.includes('child') || 
        lowerPrompt.includes('toddler') || 
        lowerPrompt.includes('boy') || 
        lowerPrompt.includes('quiet') || 
        lowerPrompt.includes('scared') || 
        lowerPrompt.includes('noise')
      ) {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Kid-Friendly & Quiet Grooming)

**Client Request:** "${cleanPrompt}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"We will perform a quick, zero-snag crop today. Kids can get restless and scared of loud tools, so I am going to use our whisper-quiet brushless clippers. They have hypoallergenic blades that stay completely cool to ensure their ears and neck stay safe and comfortable."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Saber Clipper**
    *   *Why:* Whisper-quiet brushless motor operation produces minimal vibration, keeping young clients relaxed and steady.
*   **The Product:** **StyleCraft Anti-Friction Talc-Free Powder**
    *   *Why:* Soothes sensitive skin immediately post-cut and catches loose clippings without causing throat or skin irritation.
`;
      } else if (
        lowerPrompt.includes('long') || 
        lowerPrompt.includes('scissor') || 
        lowerPrompt.includes('undercut') || 
        lowerPrompt.includes('pompadour') || 
        lowerPrompt.includes('flow') || 
        lowerPrompt.includes('slick')
      ) {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Long Hair Flow & Pompadours)

**Client Request:** "${cleanPrompt}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"To preserve your hair's natural flow and movement, we will use a hybrid scissor-over-comb method on top. We'll run a clean undercut taper on the neck and temples to reduce bulk, then blend it into the long sections to allow a structured pompadour style."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Rebel Clipper**
    *   *Why:* Packed with a supercharged magnetic motor to clear bulk from undercuts in a single pass.
*   **The Product:** **StyleCraft Classic Pomade (High Shine & Strong Hold)**
    *   *Why:* Combines maximum hold and high gloss to structure long pompadours or slick-backs with clean definition.
`;
      } else {
        output = `### 💈 BARBER CONSULTATION PROTOCOL (Topic: Classic Fade & Style)

**Client Request:** "${cleanPrompt || 'Client wants a high fade but has sensitive skin'}"

---

#### 🗣️ WHAT TO SAY TO THE CLIENT (PROFESSIONAL EXPLANATION)
*"For your hair type, I'm going to perform a classic high skin fade today. We will keep the top well-balanced and blend it smoothly into the sides. I'll finish by cleaning up the neck area and styling it with a premium styling pomade to lock in the look all day."*

#### 🛍️ RECOMMENDED PRODUCT & UP-SELL SUGGESTION
*   **The Tool:** **StyleCraft Instinct Metal Clipper**
    *   *Why:* The Vector motor adjusts torque automatically depending on hair density, ensuring no pulling or snagging.
*   **The Product:** **StyleCraft Matte Pomade (Strong Hold)**
    *   *Why:* Perfect for holding classic structures without adding excessive shine.
`;
      }
    }
  }


  // 3. PRODUCT INNOVATION AI
  else if (category === 'product-innovation') {
    const lowerPrompt = cleanPrompt.toLowerCase();
    const conceptName = cleanPrompt.toUpperCase() || 'SMART BEARD STRAIGHTENER';

    if (
      lowerPrompt.includes('shaver') ||
      lowerPrompt.includes('foil') ||
      lowerPrompt.includes('razor') ||
      lowerPrompt.includes('shave') ||
      lowerPrompt.includes('stubbl')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **Micro-Thin Titanium Foils:** Ultra-flexible foil sheets that glide over facial contours, catching flat-lying whiskers without skin friction.
*   **Dual-Contra Cutter Blade System:** Double cutters oscillating in opposite directions to eliminate vibration and optimize cut speed.
*   **Sealed Waterproof Shell (IPX7):** Allows clean styling both wet (with lather) and dry, and makes cleanup under running water instant.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Gold Titanium Foil Upgrade:** Standardize on hypoallergenic gold-titanium foil covers to protect hyper-sensitive skin from shaving bumps.
*   **Quick-Release Blade Lock:** Implement a side button eject mechanism for foil heads to ease cleaning and blade replacements.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **The Zero-Gap Skin Blend:** Cuts hair down to exactly 0.1mm, providing the smoothest professional neck fade transitions on the market.
*   **120-Minute Cordless Runtime:** High-capacity Lithium-Ion battery that keeps stations running all day without constant charging.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Premium Skin Comfort]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Traditional foil shavers vibrate violently and cause razor burn on sensitive necks. StyleCraft wins with **waterproof contra-cutters**, **hypoallergenic gold foils**, and **whisper-quiet motor operations**.
`;
    } else if (
      lowerPrompt.includes('straight') ||
      lowerPrompt.includes('comb') ||
      lowerPrompt.includes('brush') ||
      lowerPrompt.includes('heat') ||
      lowerPrompt.includes('flat iron')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **Intelligent Thermal-Mapping:** Dual-zone sensors that read hair thickness 200 times per second to maintain optimal, non-damaging temperatures.
*   **Cordless Induction Charging:** Sleek, heavy-weight metallic charging block that acts as a display piece on any counter.
*   **Ionic De-Frizzer Matrix:** Infuses negative ions directly into the beard bristles to tame unruly curls in a single pass.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Anti-Scald Bristle Tip Design:** Lengthen the outer cool-touch bristles by 2mm to ensure complete skin protection even on short beards.
*   **Double-Lock Travel Mode:** Prevent accidental activation in travel bags with an integrated physical lock ring.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **The 30-Second Beard Reset:** Market the product as the ultimate grooming shortcut—perfectly straightened and styled beard in under 30 seconds.
*   **Hypoallergenic Ceramic Shell:** Zero skin reaction, even with daily close contact.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Premium Edgy Elite]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Competitors use heavy corded designs and cheap plastics that heat unevenly. StyleCraft differentiates with **cordless freedom**, **luxury chrome aesthetic**, and **adaptive thermal safety**.
`;
    } else if (
      lowerPrompt.includes('dry') ||
      lowerPrompt.includes('blow') ||
      lowerPrompt.includes('air') ||
      lowerPrompt.includes('diffuser') ||
      lowerPrompt.includes('temp')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **High-Velocity Digital BLDC Motor:** Spins at 110,000 RPM to generate ultra-concentrated airflow, cutting drying time by 50%.
*   **Active Heat Shield Technology:** Monitors exhaust temperature 40 times per second to prevent structural heat damage to the hair shaft.
*   **Magnetic Styling Concentrators:** Snap-on styling nozzles and diffusers that rotate 360° to easily direct air styling streams.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **QuietAir Acoustic Calibrations:** Redesign the intake chamber to shift motor pitch above human hearing range, creating a quieter salon environment.
*   **Self-Cleaning Air Flow Reversal:** Add a button sequence that reverses fan direction to eject trapped hair and dust from the rear filter mesh.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **Hydrating Ionic Glow Finish:** Lock in natural hair moisture by emitting millions of plasma ions, eliminating frizz and enhancing shine.
*   **Ultra-Lightweight Ergonomics:** Weight balanced at only 380 grams, reducing elbow and wrist strain during long blowouts.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Advanced Aerodynamic Luxury]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Standard blow dryers are heavy, loud, and dry hair through excessive heat which causes frizz and splits. StyleCraft wins with **concentrated high-velocity BLDC motors**, **acoustic silencing**, and **ion-rich moisture locks**.
`;
    } else if (
      lowerPrompt.includes('oil') ||
      lowerPrompt.includes('clean') ||
      lowerPrompt.includes('sanit') ||
      lowerPrompt.includes('wash') ||
      lowerPrompt.includes('hygien') ||
      lowerPrompt.includes('uv')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **UV-C Sanitation Chamber:** Uses dual UV-C LED arrays to eliminate 99.9% of bacteria and viruses on clipper blades in just 2 minutes.
*   **Lubrication Mist Injection:** Automatic fluid pump system that atomizes sanitizing blade oil directly into the cutting assembly.
*   **Active Drying Ventilation:** High-efficiency micro-fans that expel moisture from the blades to prevent rust or scaling.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Drip Tray Drainage:** Include a removable rubber drip tray under the sanitizing bay to capture excess oil and simplify cleaning.
*   **Universal Tool Adapters:** Add adjustable silicone guide clips so clippers and trimmers of any brand lock firmly into the sanitizing cradle.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **2-in-1 Sanitizing & Oiling:** Sanitize and oil grooming tools automatically between clients, saving 3 minutes per service rotation.
*   **Eco-Friendly Fluid Pods:** Replace aerosol cans with refillable cartridge pods, reducing waste and toxic shop emissions.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Hygienic Automation]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Competitors require manual spraying with toxic blue aerosol cans that get messy. StyleCraft wins with **closed-chamber UV sanitation**, **automated dry-mist oiling**, and **clean universal docks**.
`;
    } else if (
      lowerPrompt.includes('case') ||
      lowerPrompt.includes('travel') ||
      lowerPrompt.includes('bag') ||
      lowerPrompt.includes('box') ||
      lowerPrompt.includes('stand') ||
      lowerPrompt.includes('tray') ||
      lowerPrompt.includes('organiz')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **Shock-Absorption EVA Shell:** Semi-rigid outer frame that cushions expensive clippers and glass styling bottles from heavy drops.
*   **Custom Modular Inserts:** Adjustable velcro dividers and form-fitting slots to secure trimmers, guards, foils, and shears.
*   **Smart Security Bluetooth Tag:** Integrated tracking tag that alerts the owner via mobile app if the case is moved or left behind.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Water-Resistant Zipper Lining:** Use rubber-sealed waterproof zippers to prevent water spills from entering the storage chamber.
*   **Integrated Power Bar Slot:** Incorporate a cord pass-through slot so trimmers can charge inside the case while it remains closed.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **The Station-to-Go Portfolio:** Open the case flat on any barber tray to immediately create a professional, organized workstation.
*   **Heavy-Duty Ballistic Nylon:** Wear-resistant outer casing that repels loose hair clippings, dust, and styling liquids.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Secure Modular Travel]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Competitors design generic, soft bags that let tools rattle around and break. StyleCraft wins with **shockproof rigid EVA frames**, **modular partition layouts**, and **wireless tracking capabilities**.
`;
    } else if (
      lowerPrompt.includes('shear') ||
      lowerPrompt.includes('scissor') ||
      lowerPrompt.includes('cut') ||
      lowerPrompt.includes('thinning')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **Cryogenic Japanese Cobalt Steel:** Heated and frozen at sub-zero temperatures to achieve ultra-high hardness, holding a razor edge 3x longer.
*   **3D Swivel Thumb Handle:** Rotating thumb rings that adjust dynamically to the hand's natural motion, preventing carpal tunnel strain.
*   **Tension Dial Adjustment:** Micro-click leaf-spring tension dial to customize blade tightness without requiring specialized tools.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Silicone Silencer Bumpers:** Utilize premium dense silicone inserts on the finger stops to eliminate metal-on-metal noise during cutting.
*   **Convex Edge Blade Grind:** Hand-hone the blades to an aggressive 45-degree convex angle to allow effortless slide-cutting.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **Ergonomic Strain Reduction:** Relieves thumb and wrist stress by up to 40%, keeping professional stylists cutting comfortably all day.
*   **Micro-Serrated Control:** Catches hair strands perfectly on the blade tips, preventing hair slippage during blunt section cuts.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Premium Ergonomic Shears]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Competitors offer generic shears with straight handles that lock the hand into uncomfortable cutting angles. StyleCraft wins with **dynamic 3D swivels**, **cryo-treated Japanese steel**, and **leaf-spring tension tuning**.
`;
    } else if (
      lowerPrompt.includes('smart') ||
      lowerPrompt.includes('sensor') ||
      lowerPrompt.includes('app') ||
      lowerPrompt.includes('connected') ||
      lowerPrompt.includes('digital') ||
      lowerPrompt.includes('iot')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **Biometric Usage Sensors:** Monitors active cutting runtime, blade temperature, and motor efficiency, sending health reports to your mobile device.
*   **App-Controlled Speed Profiles:** Customize trimmer RPM levels (from 5,000 to 10,000) via the StyleCraft App to match your fading preference.
*   **Smart Maintenance Alerts:** Notifies the barber via LED ring indicators when blades need sanitation, alignment adjustment, or oil.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Off-Grid Local Storage:** Allow the clipper to store usage logs offline when disconnected, syncing details automatically upon reconnection.
*   **Wireless Charging Stand Base:** Package the tool with a magnetic induction base that charges and syncs statistics concurrently.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **Predictive Maintenance Alerts:** Recommends blade replacement *before* the trimmer starts snagging hair, ensuring peak performance.
*   **Station Metrics Dashboard:** View client counts, active usage times, and blade efficiency to audit and optimize shop productivity.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Connected Smart Grooming]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Competitors design standard tools that run blindly without tracking blade wear or temperature. StyleCraft wins with **active usage tracking**, **app-customized motor speeds**, and **predictive hardware health alerts**.
`;
    } else if (
      lowerPrompt.includes('trimmer') ||
      lowerPrompt.includes('clipper') ||
      lowerPrompt.includes('blade') ||
      lowerPrompt.includes('cutter') ||
      lowerPrompt.includes('motor') ||
      lowerPrompt.includes('edger') ||
      lowerPrompt.includes('detailer')
    ) {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **Ultra-Torque Adaptive Engine:** Calibrates motor speed based on hair density feed, ensuring zero snagging on thick bulk hair.
*   **Diamond-Like Carbon (DLC) Blades:** Stays up to 10°F cooler than traditional steel blades, retaining micro-sharpness for longer.
*   **Modular Ergo Chassis:** Swap out bottom armor plates to configure customized ergonomics for either precision detailing or styling bulk.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Vibration Absorption Mounts:** Dampen internal engine vibrations to prevent hand fatigue during long professional barber shifts.
*   **Thumb-Rest Indentation:** Add a rubberized thumb notch on the casing cover to maximize balance and leverage during fade work.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **The Zero-Snag Guarantee:** Cuts hair of any texture smoothly on the first pass, cutting station turnaround time in half.
*   **Hypoallergenic Blade Coating:** Safe for sensitive skin, eliminating razor burns or post-trim irritation.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Pro High-Performance Elite]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Competitors design bulky clippers with standard steel blades that heat up quickly and tug hair. StyleCraft wins with **hypoallergenic cool-running DLC blades**, **lightweight modular design**, and **adaptive torque technology**.
`;
    } else {
      output = `### 💡 PRODUCT CONCEPT EVALUATION: **"${conceptName}"**

---

#### 🌟 1. CORE INNOVATION FEATURES
*   **Modular Ergonomics:** Custom casing shell inserts that let users adjust weight balances and hand grasps to fit their cutting style.
*   **Pro-Grade Recharge Dock:** Weighted metallic charging dock base that anchors securely to any station tray.
*   **Next-Gen Adaptive Torque:** Automatically increases motor output power when encountering thick hair density blocks.

#### 🛠️ 2. RECOMMENDED PRODUCT IMPROVEMENTS
*   **Premium Matte Finishing:** Apply a sweat-resistant matte soft-touch coating to ensure a secure grip during long styling sessions.
*   **Quick-Access Charging Port:** Position the charging port on the rear spine for easier vertical docking access.

#### 💎 3. UNIQUE SELLING POINTS (USP)
*   **Pro Station Optimization:** Designed by master stylists to reduce wrist strain and speed up service times.
*   **Cool-Blade Engineering:** Special composite blades that run 15% cooler than competitor steel blades.

#### 📊 4. MARKET DIFFERENTIATION & POSITIONING

\`\`\`
[Market Position: Premium Professional Elite]
Low Cost ─────────────────────────── High Cost
                       ▲ (StyleCraft)
Generic Tech ─────────────────────── Smart Tech
                       ▲ (StyleCraft)
\`\`\`

*   **Primary Competitor Weakness:** Generic competitor tools use high-vibration motors that get hot and lack adaptive power. StyleCraft wins with **cool-running blade metals**, **balanced modular ergonomics**, and **high-torque engines**.
`;
    }
  }
  // 4. WORKFLOW RECOMMENDER
  else if (category === 'workflow-recommender') {
    const lowerPrompt = cleanPrompt.toLowerCase();
    const taskName = cleanPrompt || 'Writing newsletters and checking inventory';

    // 1. Reconcile specific manual times based on exact matches or regex searches
    let manualTimeMins = 90; // Default fallback
    if (taskName === 'Writing shop newsletters and checking inventory') manualTimeMins = 90;
    else if (taskName === 'Replying to customer refund queries and reviews') manualTimeMins = 120;
    else if (taskName === 'Scheduling barber hours and styling lessons') manualTimeMins = 60;
    else if (taskName === 'Drafting Instagram campaigns for Instinct trimmer launch') manualTimeMins = 150;
    else if (taskName === 'Creating blade oil maintenance checklists for staff') manualTimeMins = 45;
    else if (taskName === 'Formulating upsell scripts for hair styling waxes') manualTimeMins = 75;
    else if (taskName === 'Reviewing product defect emails and return policies') manualTimeMins = 100;
    else if (taskName === 'Generating daily shift checkouts and cash balances') manualTimeMins = 50;
    else {
      // Custom task time detection
      const hourMatch = lowerPrompt.match(/(\d+(?:\.\d+)?)\s*(?:hour|hr|h\b)/i);
      const minMatch = lowerPrompt.match(/(\d+)\s*(?:min|minute|m\b)/i);
      if (hourMatch) {
        manualTimeMins = Math.round(parseFloat(hourMatch[1]) * 60);
      } else if (minMatch) {
        manualTimeMins = parseInt(minMatch[1], 10);
      }
    }

    const aiTimeMins = Math.max(2, Math.min(25, Math.round(manualTimeMins * 0.1)));
    const netSavings = manualTimeMins - aiTimeMins;
    const efficiencyGain = Math.round((netSavings / manualTimeMins) * 100);

    // 2. Classify task type using priority check
    const isDefectOrWarranty = lowerPrompt.includes('defect') || lowerPrompt.includes('warranty') || lowerPrompt.includes('return polic') || lowerPrompt.includes('rma') || lowerPrompt.includes('damaged') || lowerPrompt.includes('broken');
    const isScheduling = lowerPrompt.includes('schedule') || lowerPrompt.includes('hour') || lowerPrompt.includes('lesson') || lowerPrompt.includes('shift') || lowerPrompt.includes('staff') || lowerPrompt.includes('calendar') || lowerPrompt.includes('book') || lowerPrompt.includes('roster') || lowerPrompt.includes('appointment');
    const isMaintenance = lowerPrompt.includes('oil') || lowerPrompt.includes('clean') || lowerPrompt.includes('maintenance') || lowerPrompt.includes('checklist') || lowerPrompt.includes('hygien') || lowerPrompt.includes('sanit') || lowerPrompt.includes('blade') || lowerPrompt.includes('tool');
    const isUpsell = lowerPrompt.includes('upsell') || lowerPrompt.includes('sales') || lowerPrompt.includes('wax') || lowerPrompt.includes('product') || lowerPrompt.includes('pitch') || lowerPrompt.includes('retail') || lowerPrompt.includes('pomade') || lowerPrompt.includes('clay') || lowerPrompt.includes('beard oil');
    const isFinance = lowerPrompt.includes('checkout') || lowerPrompt.includes('cash') || lowerPrompt.includes('balance') || lowerPrompt.includes('finance') || lowerPrompt.includes('ledger') || lowerPrompt.includes('close') || lowerPrompt.includes('tally') || lowerPrompt.includes('register') || lowerPrompt.includes('reconcil');
    const isCustomerSupport = lowerPrompt.includes('refund') || lowerPrompt.includes('customer') || lowerPrompt.includes('reply') || lowerPrompt.includes('complain') || lowerPrompt.includes('cx') || lowerPrompt.includes('support') || lowerPrompt.includes('ticket') || lowerPrompt.includes('email') || lowerPrompt.includes('review');
    const isSocialMarketing = lowerPrompt.includes('instagram') || lowerPrompt.includes('launch') || lowerPrompt.includes('campaign') || lowerPrompt.includes('post') || lowerPrompt.includes('social') || lowerPrompt.includes('media') || lowerPrompt.includes('marketing') || lowerPrompt.includes('newsletter') || lowerPrompt.includes('ad') || lowerPrompt.includes('copy') || lowerPrompt.includes('write');

    const actionPhrase = cleanActionPhrase(taskName);
    let useCaseName = '';
    let role = '';
    let toneStyle = '';
    let contextDescription = '';
    let includePoints = [];
    let benefitStatement = '';

    if (isDefectOrWarranty) {
      useCaseName = 'Product Defect Classifier & Warranty Response Assistant';
      role = 'StyleCraft Quality Assurance Lead';
      toneStyle = 'Empathetic, clear, and resolution-focused';
      benefitStatement = `By automating the classification of product failures and drafting template responses, you can turn a tedious backlog of defect emails into a 15-minute review and approve process.`;
      contextDescription = `Drafting policy-aligned support replies for client inquiries relating to: "${actionPhrase}"`;
      includePoints = [
        'A sincere, brand-aligned apology for the product performance issues.',
        'Clear instructions to return the item securely using a prepaid shipping label.',
        'Required proof of purchase or troubleshooting steps to validate the warranty claim.',
        'Resolution details outlining a direct replacement shipment, refund, or $20 store voucher credit.'
      ];
    } else if (isScheduling) {
      useCaseName = 'Barber Shift & Styling Lesson Scheduling Coordinator';
      role = 'StyleCraft Shop Operations Manager';
      toneStyle = 'Highly organized, structured, and operational';
      benefitStatement = `By using structured scheduling prompts to balance shift rotations and tutor calendars, you can organize daily and weekly barber schedules in minutes instead of hours.`;
      contextDescription = `Creating shift rotations, lesson timings, and apprentice training hours for: "${actionPhrase}"`;
      includePoints = [
        'A clear shift roster table detailing barber and apprentice allocations.',
        'Scheduled training blocks, styling masterclass slots, and peak hour coverage guides.',
        'Actionable task allocations (reception duties, sanitation routines, blade zero-gapping shifts).',
        'Adjustment procedures detailing how barbers can swap hours or request coverage.'
      ];
    } else if (isMaintenance) {
      useCaseName = 'Tool Maintenance Checklist & Sanitation Protocol Creator';
      role = 'StyleCraft Technical Operations Director';
      toneStyle = 'Instructional, step-by-step, and educational';
      benefitStatement = `By generating clear maintenance checklists, you ensure that tool sanitation, screw adjustments, and blade oiling instructions are consistently followed by all shop staff.`;
      contextDescription = `Creating standard operating checklists and cleaning guidelines for: "${actionPhrase}"`;
      includePoints = [
        'Step-by-step instructions for cleaning hair debris out of clippers and trimmers.',
        'A clear blade oiling schedule (e.g. 3 drops of oil after every 3 service rotations).',
        'Tension screw checks and zero-gap blade alignment verification steps.',
        'Sanitation steps using anti-bacterial cooling sprays between client haircuts.'
      ];
    } else if (isUpsell) {
      useCaseName = 'Retail Upsell & Client Dialogue Coach';
      role = 'StyleCraft Sales Training Strategist';
      toneStyle = 'Natural, persuasive, conversational, and low-pressure';
      benefitStatement = `By generating natural dialogue scripts and objection-handling tracks, you empower stylists to pitch retail grooming products easily post-service.`;
      contextDescription = `Formulating conversation scripts and product pitch guides for: "${actionPhrase}"`;
      includePoints = [
        'A natural opening question transitioning from styling the client to recommending a retail product.',
        'Benefit explanations focusing on texture, hold, and styling finish in simple client terms.',
        'Objection handling strategies addressing price barriers or current habits.',
        'A soft closing recommendation that coordinates with their checkout receipt.'
      ];
    } else if (isFinance) {
      useCaseName = 'Shift Financial Compiler & Reconciliation Assistant';
      role = 'Barbershop Business Bookkeeper & Accountant';
      toneStyle = 'Analytical, structured, and tabular';
      benefitStatement = `By automating daily register summaries, you can reconcile cash drawers, card terminal logs, and tips accurately at closing.`;
      contextDescription = `Reconciling cash drawer receipts, card processor sheets, and checkouts for: "${actionPhrase}"`;
      includePoints = [
        'A clean tabular format summarizing service sales, product retail, and tips.',
        'A step-by-step cash drawer balancing checklist.',
        'Audit guidelines for investigating discrepancies between processor logs and register closing states.',
        'An end-of-shift reporting template ready for accounting review.'
      ];
    } else if (isCustomerSupport) {
      useCaseName = 'Customer Support Query & Review Response Assistant';
      role = 'StyleCraft Lead Customer Experience Manager';
      toneStyle = 'Polished, customer-first, and professional';
      benefitStatement = `By delegating support email drafts to AI, you can resolve customer questions and feedback in minutes, keeping service ratings high.`;
      contextDescription = `Drafting clear, empathetic, and professional customer responses for: "${actionPhrase}"`;
      includePoints = [
        'Personalized greeting addressing the customer and thanking them for their feedback.',
        'Direct and clear answers resolving the specific query or refund status.',
        'Actionable next steps (refund processing timelines of 3-5 days or return guidelines).',
        'A friendly, brand-aligned closing signature.'
      ];
    } else if (isSocialMarketing) {
      useCaseName = 'Brand Copywriting & Social Media Campaign Creator';
      role = 'StyleCraft Lead Brand Voice Copywriter';
      toneStyle = 'High-energy, modern, edgy, and engaging';
      benefitStatement = `By leveraging AI to draft email newsletters, social captions, and hook scripts, you can maintain a consistent brand presence and drive product clicks.`;
      contextDescription = `Generating social copy, captions, and launch messages for: "${actionPhrase}"`;
      includePoints = [
        'An attention-grabbing subject line or social media hook.',
        'A bulleted list of highlighted product benefits (e.g. Vector motor speed or DLC blades).',
        'A strong Call to Action (CTA) pointing customers to shop or book.',
        'Relevant tags and creative visual suggestions for photo or video assets.'
      ];
    } else {
      useCaseName = 'Automated Task & Workflow Optimizer';
      role = 'StyleCraft Productivity Coach';
      toneStyle = 'Clear, analytical, and professional';
      benefitStatement = `By automating this custom daily task, you can streamline manual routines and focus more time on client styling and shop operations.`;
      contextDescription = `Developing an automated workflow structure for: "${actionPhrase}"`;
      includePoints = [
        'A structured outline detailing step-by-step instructions to optimize the task.',
        'A custom automation template designed to accelerate outputs.',
        'Key performance metrics to track time saved and productivity gains.',
        'Best practices for maintaining human-in-the-loop review on generated results.'
      ];
    }

    output = `### ⚙️ WORKFLOW OPTIMIZATION RECOMMENDATION

**Your Daily Activity:** "${taskName}"

---

#### 🤖 AI USE CASE: ${useCaseName}
${benefitStatement}

#### 📝 RECOMMENDED PROMPT (COPY & USE)
\`\`\`text
You are StyleCraft's ${role}. Help the user optimize the following task: "${actionPhrase}".
Context: ${contextDescription}
Tone: ${toneStyle}
Include:
${includePoints.map(item => `- ${item}`).join('\n')}
\`\`\`

#### ⏱️ ESTIMATED TIME SAVED
*   **Current Manual Time:** ~${manualTimeMins} mins / day
*   **AI-Assisted Time:** ~${aiTimeMins} mins / day
*   **Net Daily Savings:** **${netSavings} Minutes (${efficiencyGain}% Efficiency Gain)**
`;
  }

  return {
    success: true,
    output,
    timestamp: new Date().toLocaleTimeString()
  };
}

export function stripMarkdown(text: string): string {
  if (!text) return '';
  return text
    .replace(/###\s+/g, '')                  // Remove H3 headers
    .replace(/####\s+/g, '')                 // Remove H4 headers
    .replace(/\*\*/g, '')                    // Remove bold indicators
    .replace(/>\s+/g, '')                    // Remove blockquotes
    .replace(/^\s*[\*\-]\s+/gm, '• ')        // Replace bullet markers with clean bullet char
    .replace(/^\s*(\d+)\.\s+/gm, '$1. ')     // Clean numbers formatting
    .replace(/`/g, '')                       // Remove code block backticks
    .trim();
}
