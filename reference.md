# Master Prompt for Building the Sarthi Prototype in [Claude.ai](http://Claude.ai)

> **How to use this:** Open a fresh chat in [claude.ai](http://claude.ai) (use Claude Sonnet 4.5 or Opus for best results). Copy everything between the `=== PROMPT STARTS ===` and `=== PROMPT ENDS ===` markers below and paste as a single message. The first response should give you a complete working artifact. Use the iteration prompts at the bottom to polish.

---

## Why this prompt is structured the way it is

Claude produces dramatically better artifacts when given (a) a complete design system with exact values rather than abstract style guidance, (b) screen-by-screen specifications instead of "build me a flow," (c) the actual user/persona context so the generated copy feels authentic, (d) explicit anti-patterns to avoid, and (e) hard technical constraints upfront (no localStorage, single file, specific libraries). This prompt provides all five. It's intentionally long — short prompts produce generic artifacts.

---

## === PROMPT STARTS ===

You are building a high-fidelity interactive mobile prototype for a product management competition. The prototype must look and feel like a polished feature inside a real consumer app, not a generic demo. Read the entire spec before writing any code.

## What you are building

**Sarthi** — an AI co-pilot embedded inside the **Swiggy Delivery Partner App** (the app used by Swiggy's 300,000+ gig delivery partners in India). Sarthi is voice-first, vernacular (Hindi as primary demo language), and agentic — it doesn't just answer questions, it takes actions on the partner's behalf (notifying customers, escalating to restaurants, pre-filling cancellation reasons, protecting partner ratings).

You will build a single React artifact that demonstrates three connected flows on a mobile viewport. The judges who will see this prototype are product managers and tech leads — they will judge it on polish, animation quality, persona authenticity, and how convincingly it integrates into Swiggy's visual language.

## Who Sarthi serves

The protagonist is **Rajesh Kamble, 26, Pune, Hindi-Marathi speaker, 6 months on Swiggy**. He earns ₹18,000/month doing 18–22 deliveries per day. He faces 8–12 unscripted crisis moments per week (restaurant won't release order, customer abusive, wrong address, app glitch) and currently has no in-language real-time help. Every Hindi line in the prototype should sound like something Rajesh would actually say or want to hear — not stiff, not formal Devanagari, conversational Hindi with natural code-switching where appropriate (e.g. "OK", "cancel" as English words inside Hindi sentences is realistic).

## Technical constraints (non-negotiable)

- **Single React artifact.** No multi-file project. Everything in one default-exported component.
- **React + Tailwind only.** Tailwind core utility classes (the artifact runtime does not have a Tailwind compiler — use only standard utility classes that exist in the base stylesheet).
- **No localStorage, sessionStorage, or any browser storage.** Use React `useState` for everything. Persistence across reload is not required.
- **Allowed imports:** `react`, `lucide-react` (icons only), `framer-motion` IS available — use it for animations.
- **No external API calls.** No `fetch`, no real speech APIs that require microphone permission, no third-party services. Voice is simulated visually (see Voice Interaction section below).
- **Mobile viewport.** The artifact must look correct at 375–414px width (iPhone sizes) and at desktop. Default the artifact display to a 390px-wide phone frame centered on screen at desktop sizes; at viewport widths below 480px, render full-bleed.
- **No console errors.** No missing imports, no undefined variables, no React key warnings.

## Visual design system (use these exact values)

**Brand colors — match Swiggy's actual palette:**

- Primary orange: `#FC8019` (Swiggy's exact orange — use this for buttons, the Sarthi button, active states)
- Deep orange: `#E8731A` (hover/pressed states)
- Soft orange tint: `#FFF4EC` (backgrounds for orange-themed cards)
- Pure white: `#FFFFFF`
- Off-white background: `#FAFAFA`
- Text primary: `#1C1C1C`
- Text secondary: `#686B78`
- Border / divider: `#E5E7EB`
- Success green: `#3D9970`
- Alert red: `#E03546`
- Sarthi accent (a slightly warmer orange that distinguishes Sarthi from Swiggy): `#FF8A3D` with a soft glow

**Typography:**

- Font family: use `'Inter', system-ui, -apple-system, sans-serif` — Inter mimics Swiggy's actual font well
- For Hindi/Devanagari, the system fallback will handle rendering — do not import additional fonts
- Headings: tracking-tight, weight 700
- Body: weight 400, leading-relaxed
- Hindi text in chat bubbles should be slightly larger (text-lg) than the English subtitle below (text-xs, text-gray-500)

**Spacing & radius:**

- Card border radius: `rounded-2xl` (16px) for major cards, `rounded-xl` (12px) for inner elements, `rounded-full` for buttons and Sarthi orb
- Card shadow: `shadow-sm` for resting cards, `shadow-lg` for elevated/active cards
- Standard padding inside cards: `p-4` (16px)
- Screen padding: `px-4` (16px sides), `pt-6 pb-24` (room for bottom nav)

**Status bar:** Always include a faux iOS-style status bar at top of every screen — time on left (show `9:47`), signal/wifi/battery icons on right. Height: `h-11`, background matches screen below.

**Bottom navigation:** 5 tabs (Home, Orders, Earnings, Performance, Account) with lucide-react icons. The active tab is highlighted orange. Bottom nav stays visible across all main screens. The Sarthi floating button overlays the bottom-right area, just above the nav.

## The Sarthi button (the most important UI element)

This is the visual signature of the entire product. Get this right.

- A perfectly round button, 64px diameter, positioned `fixed bottom-24 right-4` so it floats above the bottom nav
- Background: gradient from `#FF8A3D` to `#FC8019` (top-left to bottom-right)
- Inside: a stylized "S" or a microphone icon (use lucide-react `Mic` icon, white, 28px) — pick microphone for clearer affordance
- A continuous gentle pulsing glow around it: use `box-shadow` with `0 0 0 0 rgba(255, 138, 61, 0.7)` animated outward via a CSS keyframe animation, repeating every 2s
- When pressed (long-press in real product), it transitions to the listening overlay (described below)
- Add a small "Sarthi" label below or beside the button in a tooltip-like pill on first-load, fading out after 3 seconds

## App shell (persistent across all main screens)

1. iOS-style status bar (h-11)
2. Top header (h-14) — left: hamburger icon + greeting "Namaste, Rajesh"; right: notification bell with red dot
3. Main content area (scrollable)
4. Bottom nav (h-16) with 5 tabs
5. Sarthi floating button (above bottom nav)

## The three flows to build

You will build a single artifact with a top-level state machine that navigates between three flows. Add a small floating "Demo Navigator" widget in the top-right corner (a small pill-shaped control with 3 dots representing each flow) so the demo presenter can jump between flows without playing through onboarding every time. The Demo Navigator is for the presenter; it should be visually subtle but functional.

### Flow A — Onboarding (5 screens)

The new partner sees Sarthi for the first time. This proves Sarthi can replace the existing skippable video training with a conversational, voice-validated experience.

**Screen A1 — Welcome:** Full-screen takeover. White background. Centered: the Sarthi orb (larger, 120px, same gradient + glow as the button) pulsing gently. Below the orb: "नमस्ते राजेश 👋" in large Devanagari (text-3xl, font-bold), and below in smaller text "Welcome to Swiggy. Main hoon Sarthi — aapka delivery partner co-pilot." with English subtitle "I'll help you start earning in the next 90 minutes." A language picker chip row: Hindi (selected), Marathi, Tamil, Telugu, Bengali, Kannada, Odia, English — only Hindi is interactive; tapping others shows a small "Coming soon" toast. CTA button at bottom: "Chalo shuru karte hain" (Let's start).

**Screen A2 — KYC upload, Sarthi-guided:** Top: a small Sarthi orb in the header (32px) with a chat bubble: "Pehle license dikhao, sirf face up rakhna" / "First show your license, keep it face up." Below: a dashed-border upload box with a camera icon and "Tap to scan license." Tapping it auto-progresses to a state where the box shows a green checkmark with "✓ Scanned successfully" and Sarthi's bubble updates to "Shabaash! Ab Aadhaar dikhao." Repeat for Aadhaar with another tap-to-progress. Below the upload boxes, a "Continue" button that's disabled until both are scanned.

**Screen A3 — Conversational training scenario:** This is the killer screen of Flow A. Title at top: "Step 1 of 3 — Real situations." Below it, a chat-message-style card showing Sarthi's voice avatar (small orb with a tiny audio-wave icon overlay indicating it's speaking) and a chat bubble in Hindi: "Kalpana karo: tum restaurant pahunche, lekin order ready nahi hai. Restaurant wala bol raha hai '10 minute aur lagega.' Tum kya karoge?" with English subtitle "Imagine: you reach the restaurant but the order isn't ready. The owner says it'll take 10 more minutes. What will you do?" Below the question, three response options as tappable cards:

- (a) "10 minute wait karoonga, kuch nahi karoonga"
- (b) "Cancel kar doonga, time waste hoga"
- (c) "Swiggy app pe 'restaurant delay' button daboonga, escalate karoonga"

Tapping (a) or (b) → Sarthi card slides in: "Theek hai, lekin aur bhi achha tareeka hai. Sahi answer hai option (c). Let me explain..." with a brief explanation and an audio-play icon. Tapping (c) → green success animation + Sarthi card: "Bilkul sahi! Yahi top 10% partners karte hain." Either way, a "Next scenario →" button appears.

Include only this one scenario in the prototype; add a small progress dot indicator (●○○) showing 1 of 3 questions completed.

**Screen A4 — Quick training summary:** A clean stats card: "Aapne 3 mein se 3 sahi jawaab diye" (you got 3 of 3 correct), with three checkmark rows for the scenarios. Below: "Aapki training complete hai. Sarthi hamesha aapke saath rahega — bas niche ka orange button daba ke baat karo." A "Next: Choose your first shift →" button.

**Screen A5 — Welcome to active state:** Confetti or a subtle celebration animation. Title: "Welcome to Swiggy, Rajesh 🎉" Subtext: "Aapka pehla shift kab le sakte ho?" Below: a list of available shifts (today 6pm, tomorrow 10am, etc.) — selecting one transitions to the main app home screen (Flow B starting state).

### Flow B — The Crisis Button (HERO FLOW — this is the demo centerpiece)

This is the moment that wins the competition. Make it cinematic.

**Screen B1 — Active delivery state (the steady state of the app):** This is the home of the app shell. At the top of the content area, a prominent "Active Order" card with:

- Restaurant name: "Punjabi Tadka" with a small dish emoji 🍛
- Order items: "1x Butter Chicken, 2x Naan, 1x Lassi"
- Customer name: "Priya M." with a small phone icon (tappable, does nothing in prototype)
- Delivery address: "Flat 304, Hadapsar Green Apartments"
- Distance + ETA pill: "2.1 km · 8 min"
- Status: "Order picked up — heading to customer"
- A small static map placeholder below (use a simple SVG illustration or a gray gradient rectangle with a route line drawn through it — don't use a real map library)

Below the active order card, two cards stacked:

- Today's earnings preview: "₹487 earned · 7 orders"
- Streak: "🔥 4-day streak"

The Sarthi button floats at bottom-right, pulsing gently.

**Screen B2 — Sarthi listening overlay (triggered by tapping Sarthi button):** The entire screen background darkens with a backdrop blur (`bg-black/60 backdrop-blur-md`). Centered vertically:

- The Sarthi orb, now larger (140px) and pulsing more energetically (gradient ring expanding outward continuously)
- Below the orb, an animated waveform: 7 vertical bars in Sarthi orange, each bar's height animating independently between 8px and 48px in a sine-wave pattern (use `framer-motion` to animate `height` of each bar with a staggered delay so they look like real audio levels)
- Below the waveform, an "appearing word by word" transcript in Devanagari: simulate Rajesh speaking by revealing this sentence one word at a time with a 200ms delay between words: "भाई, restaurant order नहीं दे रहा, बोल रहा है abhi banana बाकी है। मैं क्या करूं?" with English subtitle below in smaller text: "Brother, the restaurant isn't giving the order, says it's still being made. What should I do?"
- Below the transcript, a thin status line: "Suniye… Sarthi soch raha hai" (Listening... Sarthi is thinking)
- A small "Cancel" button at the bottom that returns to B1

After the transcript finishes appearing (about 2.5 seconds total), wait 800ms more, then automatically transition to B3.

**Screen B3 — Sarthi response card (the payoff):** The dark backdrop remains. From the bottom, a large rounded card slides up with a smooth spring animation (use `framer-motion`'s `initial={{ y: 800 }} animate={{ y: 0 }} transition={{ type: 'spring', damping: 25 }}`). The card has:

- Top: A small Sarthi orb (32px) + "Sarthi" label + a tiny "speaking" audio-wave icon (animated)
- Empathy line, larger and warmer: "तेंशन मत लो, राजेश" (text-xl, font-semibold, slight orange tint)
- Subtitle: "Don't worry, Rajesh"
- A numbered action list, each item in a soft-orange tinted row with `rounded-xl bg-orange-50 p-3`:
  1. "Restaurant wale ko bolo: Swiggy app pe 'order ready' button dabaye." / "Tell the restaurant: press 'order ready' on Swiggy app."
  2. "Agar 5 minute mein nahi karta, escalate button dabao." / "If they don't do it in 5 min, press escalate."
  3. "Bas itna karo, baaki main dekh leta hoon." / "Just do that, I'll handle the rest."
- Below the action list, an "Actions taken on your behalf" footer card with `bg-green-50 rounded-xl p-3 border border-green-200`, containing three lines with green checkmark icons:
  - ✓ Restaurant manager को notify कर दिया
  - ✓ Customer को 'slight delay' SMS भेज दिया
  - ✓ Tumhari rating safe hai — no penalty
- Bottom CTA button: "Samajh gaya, dhanyavaad" / "Got it, thanks" (orange, full-width, prominent)

Tapping the CTA dismisses the card with a slide-down animation and returns to B1 with a subtle toast at the top: "Sarthi handle kar raha hai" (Sarthi is handling it).

### Flow C — Morning growth nudge (2 screens)

The next morning. Sarthi proactively coaches.

**Screen C1 — Home screen with Sarthi morning card:** Same app shell as B1, but no active order. Top of content area: a special "Sarthi" themed card with subtle warm gradient background (`bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-4`). Inside:

- Small Sarthi orb (40px) on the left
- Title: "Kal raat ka mushkil order yaad hai?" (Remember last night's tough order?)
- Subtitle: "Top 5% partners aise situations mein kya karte hain — 2 minute audio sun lo." (What top 5% partners do in such situations — listen to a 2-min audio.)
- A "Play audio" button with a play icon (orange-bordered, ghost-button style)
- A "Later" link (text-gray-500 underline)

Below this card, the regular home screen content (today's shift, earnings widgets, etc. — make these look real with realistic numbers and small static cards).

Tapping the Play audio button → opens C2.

**Screen C2 — Audio coaching modal:** A bottom sheet slides up (smaller than B3, maybe 60% of screen height). Inside:

- Sarthi orb at top (60px, gently pulsing)
- Title: "Mushkil customer ke saath kaise pesh aaye" (How to handle a difficult customer)
- An audio player UI: play/pause button, a progress bar (animated to fill over ~8 seconds for the prototype), elapsed time "0:42 / 2:14"
- Below the player, a transcript preview showing three bullet points (in Hindi with English subtitles) as if they're highlights of the audio:
  - "Shaant raho, customer ka tone mat copy karo"
  - "Pehla word hamesha 'sir' ya 'madam' rakho"
  - "Agar gaali ho, immediately Sarthi button daba ke incident file karo"
- Bottom: a "Got it. Show me what Instamart pays" link (this is the seed of Sarthi's Grow loop — selecting it shows a placeholder "Coming in Phase 3" toast and dismisses the modal)

## Voice interaction simulation

You will NOT use the real Web Speech API in this prototype (the user is integrating a server-side voice API later). Instead, simulate voice convincingly using only visual cues:

- **For Sarthi speaking:** Show a small animated audio-wave icon near the Sarthi label that pulses; show text appearing in chat bubbles. Do not attempt to play actual audio.
- **For partner speaking:** In B2, show the listening overlay with animated waveform and word-by-word transcript reveal as specified.
- **In A3 (training scenarios):** Use tappable response options — voice input isn't required for the demo.

The simulation is convincing because animation timing and visual fidelity match what real voice interaction feels like.

## Animation specifications

Use framer-motion for all major animations. Specifically:

- **Sarthi orb pulse:** continuous, infinite, 2s loop. Use a scale + box-shadow keyframe.
- **Listening waveform:** 7 bars, each independently animated between heights 8px and 48px, staggered delays of 60ms, infinite loop.
- **Card slide-up (B3, C2):** spring animation, damping 25, stiffness 200.
- **Screen transitions:** fade + slide-left when navigating forward (e.g., A1 → A2), slide-right when going back. Duration 250ms.
- **Word-by-word transcript reveal (B2):** stagger children with 150ms delay per word.
- **Confetti (A5):** brief, 1.5s, simple SVG-based or use a small celebration icon set from lucide-react.
- **Button presses:** scale down to 0.97 on tap, return to 1.0 on release (use framer-motion `whileTap`).

## Quality bar — what good looks like

- Every screen looks like it shipped from Swiggy's product team, not like a hackathon prototype.
- All Hindi text is rendered correctly in Devanagari without font-fallback uglies.
- All buttons have hover and tap states.
- All animations are smooth (60fps feel) and intentional, never gratuitous.
- The Sarthi orb's pulsing glow is the visual hero element — it should make you want to tap it.
- The B3 response card's slide-up should feel emotionally satisfying — it's the moment that sells the product.
- Mobile responsive: at viewport <480px, the app fills the screen; at larger viewports, it sits inside a 390px-wide phone frame with a subtle device chrome (rounded corners, slight bezel — use a dark gray frame with `rounded-[40px]` and `p-2` around the screen content) so desktop viewers see it as a phone.

## What to avoid

- **No Lorem ipsum.** Every piece of text is purpose-written in Hindi or English.
- **No fake Hindi.** If unsure of a Hindi sentence, use the exact lines from this spec — do not invent new ones.
- **No emojis except where specified.** The product is professional. Specified emojis: 👋 in A1, 🍛 in B1, 🎉 in A5, 🔥 in B1 streak card. No others.
- **No generic Material Design / shadcn defaults.** This is a custom-feeling Swiggy product, not a Bootstrap demo.
- **No alerts, no** `window.confirm`**, no native dialogs.** Use custom in-app toasts or modal cards.
- **No login screens, no sign-up forms.** Start the demo directly in flow A or flow B (controlled by the Demo Navigator).
- **No placeholder images from external URLs.** Use solid colors, gradients, or inline SVG illustrations.

## Initial state and Demo Navigator

When the artifact first loads, default to Flow B Screen B1 (the active delivery state) so a judge tapping "Play" immediately sees the most polished moment. The Demo Navigator in the top-right lets the presenter jump to Flow A screen A1 or Flow C screen C1. Each flow plays through linearly from its starting screen.

## Code structure guidance

- Use a single state variable `currentScreen` (string enum: `'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'B1' | 'B2' | 'B3' | 'C1' | 'C2'`).
- Top-level layout: `<div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">` wrapping the phone-frame container.
- Phone frame container: fixed 390x844px at desktop, full-bleed at mobile.
- Render screen content conditionally inside the phone frame.
- Render the persistent app shell (status bar, top nav, bottom nav, Sarthi button) only when `currentScreen` starts with 'B' or 'C'. Flow A screens are full-takeover and don't show the shell.
- Render the Demo Navigator unconditionally — it's outside the phone frame, fixed top-right of the viewport.
- Use `useEffect` with `setTimeout` to handle the auto-transitions in B2 (transcript reveal completes, then auto-advances to B3).

## Now build it.

Produce a single React component, default-exported, that implements everything above. Take your time. Don't shortcut animations. Don't simplify the Hindi text. Don't reduce the number of screens. The output of this prompt should be a prototype you would not be embarrassed to demo to the CEO of Swiggy.

When you're done, do a self-review pass: open every flow, verify every animation triggers, verify the mobile layout doesn't break, verify there are no console errors, verify all Hindi text renders correctly. Only finalize when you'd ship it.

## === PROMPT ENDS ===

---

## How to use the prompt + what to do after the first generation

### Step 1 — Paste and run

Open [claude.ai](http://claude.ai). Pick **Claude Sonnet 4.5** (or Opus if available — Opus produces noticeably better UI). Paste the entire prompt above as your first message. Wait for the artifact. Expect 60–90 seconds of generation.

### Step 2 — Verify the artifact runs

In the artifact preview:

- Confirm the Sarthi button pulses on B1
- Tap the Sarthi button → confirm the listening overlay appears with waveform
- Confirm the transcript appears word-by-word
- Confirm B3 slides up smoothly
- Use the Demo Navigator to jump to Flow A and Flow C
- Resize the browser window to test mobile responsiveness

### Step 3 — Iteration prompts (use these if needed)

Paste the relevant one as a follow-up message:

**If the Sarthi button doesn't look right:**

> The Sarthi button is the visual hero. Right now it looks flat. Rework it: add a multi-layer animated glow (an inner gradient that subtly shifts hues from `#FF8A3D` to `#FFB07A` on a 4s loop, plus an outer pulsing ring that expands to 1.4× scale and fades to transparent on a 2s loop). The orb itself should have a subtle inner shadow at the top to give it depth, like a glowing physical object. Make it irresistible to tap.

**If the Hindi text renders oddly:**

> Add an explicit Devanagari-supporting font stack to all Hindi text containers: `style={{ fontFamily: "'Noto Sans Devanagari', 'Inter', system-ui, sans-serif" }}`. Increase Devanagari text size by 1 step relative to English subtitles since Devanagari is visually denser.

**If the listening overlay waveform looks fake:**

> Rework the listening waveform: instead of independent bars with sine animations, use a center-heavy distribution where the central bars (positions 3, 4, 5) have a base height of 32px and animate to 56px, while edge bars (1, 7) have base 12px animating to 28px. Use framer-motion's `animate` prop with `repeatType: "mirror"` and `ease: "easeInOut"` for a more organic feel. Add subtle blur to the bars for a softer look.

**If the B3 response card animation is jarring:**

> The B3 response card slide-up is too abrupt. Change the animation to: `initial={{ y: 800, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', damping: 30, stiffness: 280, opacity: { duration: 0.2 } }}`. Also add a subtle scale-in from 0.95 to 1.0. The dark backdrop should fade in over 200ms before the card starts moving.

**If the desktop phone-frame is missing or looks wrong:**

> At desktop viewports (min-width: 768px), wrap the app in a phone frame: dark gray (`#1F1F1F`) rounded rectangle with `rounded-[44px]`, `p-3` padding around the screen, a small notch at the top (a black pill, 100px wide, 24px tall, centered, with rounded corners). The whole frame sits centered on a soft gray gradient background (`bg-gradient-to-br from-gray-50 to-gray-200`). At mobile viewports, the frame disappears and the app goes full-bleed.

**If you want to add voice playback when the user later integrates the API:**

> Add a `speakHindi(text)` function stub at the top of the component that currently does nothing but is wired into every Sarthi response. When the user later integrates a server-side TTS API, they'll only need to implement that single function. Comment the function clearly: `// HOOK: Integrate server-side Indian voice TTS here. Currently no-op for demo.` Call it from B3's CTA button mount, C2's audio play button, and the A3 scenario explanation.

### Step 4 — Adding real voice later (your server-side API integration)

When you're ready to add real Indian voice using your server-side API, you'll need to:

1. **For TTS (Sarthi speaking):** Replace the `speakHindi(text)` stub with a fetch call to your TTS endpoint that returns an audio blob, which you play via an `Audio()` element. Recommended Indian-voice TTS options: **Bhashini** (government-backed, free for non-commercial), **ElevenLabs** (best quality, has Hindi voices like "Anika"), **Sarvam AI** (India-focused, Hindi-native), **Google Cloud TTS** (`hi-IN-Wavenet-D` is excellent).
2. **For STT (partner speaking in B2):** Use Web Speech API (`window.SpeechRecognition`) for browser-side, or your server-side STT via Bhashini/Sarvam. The simulated word-by-word transcript reveal in B2 can be replaced with real-time STT transcript streaming.
3. **For LLM reasoning:** Behind the scenes, when the partner finishes speaking, your server sends the transcript + delivery context to a Hindi-tuned LLM (Llama 3 fine-tuned on Swiggy SOPs, or Sarvam-1, or GPT-4o with Hindi system prompt) and gets back the structured response Sarthi shows in B3.

For the prototype demo and the ProdCom submission, none of this matters — the visual simulation is enough to win. Add the real API integration only if you want a live demo for the final round.

### Step 5 — Deployment

[Claude.ai](http://Claude.ai) artifacts have a built-in "Publish" button (top-right of the artifact pane). Click it to get a public URL. That URL is what you submit as your Lovable/prototype link in ProdCom.

If you want full deployment control (custom domain, analytics, API integration), copy the artifact code into a Vite + React project locally and deploy to Vercel — takes 10 minutes. Use this command sequence:

```bash
npm create vite@latest sarthi-prototype -- --template react
cd sarthi-prototype
npm install framer-motion lucide-react
# paste the artifact code into src/App.jsx
# add Tailwind via: https://tailwindcss.com/docs/installation/using-vite
npm run dev   # to test
# then:
npx vercel    # to deploy

```

### Step 6 — Final polish checklist before submitting

- [ ] Open the prototype on your actual phone (not just the desktop preview)
- [ ] Confirm all three flows play cleanly
- [ ] Confirm the B2 → B3 transition feels cinematic (this is the demo moment)
- [ ] Confirm there's no horizontal scroll
- [ ] Confirm the Sarthi button is reachable with one thumb
- [ ] Confirm all Hindi text is legible
- [ ] Confirm the Demo Navigator works
- [ ] Record a 3-minute demo video (use Loom or your phone screen recorder) and upload it alongside your prototype link as a backup, in case judges have trouble accessing the live prototype during evaluation

---

## A note on what to expect from the first generation

Claude's first artifact attempt will likely be ~80% of what you want. The Sarthi orb may need glow tweaks. The waveform may look mechanical. The Hindi font may need explicit specification. Use the iteration prompts above to polish — each iteration takes one prompt and one minute. Plan for 3–5 iterations to get to 100%.

The total time from first prompt to finished prototype: about 90 minutes of focused work. That's faster than building from scratch in Lovable and produces a more polished result because Claude can render the full animation system in one shot.

Good luck. Build the version of Sarthi that makes Rajesh feel seen.