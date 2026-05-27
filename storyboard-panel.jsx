/* Storyboard panel — replaces FlowDescription; syncs to demo screen state. */

const STORYBOARD_FRAMES = [
  {
    id: 1,
    image: 'storyboard/1-The Crisis Begins.png',
    titleHi: 'राजेश की परेशानी',
    titleEn: 'Frame 1 — Meet Rajesh',
    caption: 'Rajesh is mid-delivery — customer not responding, address unclear, 9:47 PM.',
  },
  {
    id: 2,
    image: 'storyboard/2-The Broken System.png',
    titleHi: 'टूटा हुआ सिस्टम',
    titleEn: 'Frame 2 — The crisis',
    caption: 'English chatbot, FAQ maze, 14-minute IVR queue — no real help.',
  },
  {
    id: 3,
    image: 'storyboard/3-Oh Crap Moment.png',
    titleHi: 'ओह नहीं…',
    titleEn: 'Frame 3 — The "oh crap" moment',
    caption: 'Cancellation initiated — rating at risk, 25 minutes wasted.',
  },
  {
    id: 4,
    image: 'storyboard/4-Sarthi Appears.png',
    titleHi: 'सारथी आता है',
    titleEn: 'Frame 4 — Sarthi appears',
    caption: 'Rajesh holds the Sarthi button and speaks in Hindi.',
  },
  {
    id: 5,
    image: 'storyboard/5-The Aha Moment.png',
    titleHi: 'आहा!',
    titleEn: 'Frame 5 — The "aha" moment',
    caption: 'Customer calls back, order delivered, rating stays at 4.68.',
  },
  {
    id: 6,
    image: 'storyboard/6-Three Weeks Later.png',
    titleHi: 'तीन हफ्ते बाद',
    titleEn: 'Frame 6 — Life after Sarthi',
    caption: 'Rating 4.81, Instamart shifts, earnings up — Sarthi on his side.',
  },
];

/**
 * Maps demo screens → Rajesh storyboard frames (1–6) in narrative order.
 * Flow A: meet Rajesh → broken system → oh crap (training) → Sarthi appears
 * Flow B: crisis live → Sarthi → aha
 * Flow C: three weeks later
 */
function screenToFrame(screen, scenarioIdx = 0) {
  if (!screen) return 1;
  if (screen === 'SPLASH') return 1;

  if (screen.startsWith('A')) {
    if (screen === 'A1') return 1;
    if (screen === 'A2') return 2;
    if (screen === 'A3') return 3;
    if (screen === 'A4') return 4;
    if (screen === 'A5') return 4;
  }

  if (screen.startsWith('B')) {
    if (screen === 'B1') return 1;
    if (screen === 'B2') return 4;
    if (screen === 'B3') return 5;
    return 1;
  }

  if (screen.startsWith('C')) return 6;

  return 1;
}

function StoryboardFrame({ frameId, compact = false }) {
  const frame = STORYBOARD_FRAMES[frameId - 1] || STORYBOARD_FRAMES[0];
  const src = encodeURI(frame.image);

  if (compact) {
    return (
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-ink-200 shadow-card bg-ink-100">
          <img src={src} alt={frame.titleEn} className="w-full h-full object-cover"/>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-bold text-sarthi-deep uppercase tracking-wider">
            Story · {frame.id} / 6
          </div>
          <div className="text-[13px] font-bold text-ink-900 deva truncate">{frame.titleHi}</div>
          <div className="text-[11px] text-ink-500 truncate">{frame.titleEn}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-in" key={frameId}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-sarthi-deep">
          Rajesh&apos;s story
        </span>
        <span className="w-1 h-1 rounded-full bg-ink-300"></span>
        <span className="text-[10px] font-semibold text-ink-500">
          Frame {frame.id} of 6
        </span>
      </div>

      <div className="rounded-2xl overflow-hidden border border-ink-200 shadow-lift bg-ink-100 aspect-[4/3] relative">
        <img
          src={src}
          alt={frame.titleEn}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent px-4 py-3">
          <div className="text-[15px] font-bold text-white deva">{frame.titleHi}</div>
          <div className="text-[11px] text-white/80 font-medium">{frame.titleEn}</div>
        </div>
      </div>

      <p className="mt-3 text-[13px] text-ink-700 leading-relaxed side-text-muted">
        {frame.caption}
      </p>

      <div className="mt-4 flex gap-1">
        {STORYBOARD_FRAMES.map((f) => (
          <span
            key={f.id}
            className={`h-1 flex-1 rounded-full transition-all ${
              f.id === frame.id ? 'bg-sarthi-from' : 'bg-ink-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function StoryboardPanel({ screen, scenarioIdx = 0 }) {
  const frameId = screenToFrame(screen, scenarioIdx);
  return <StoryboardFrame frameId={frameId} compact={false} />;
}

function StoryboardMobileStrip({ screen, scenarioIdx = 0 }) {
  const frameId = screenToFrame(screen, scenarioIdx);
  return (
    <div className="md:hidden w-full max-w-[390px] mx-auto px-4 mb-3">
      <div className="rounded-2xl bg-white/90 backdrop-blur border border-ink-200 p-3 shadow-card">
        <StoryboardFrame frameId={frameId} compact={true} />
      </div>
    </div>
  );
}

Object.assign(window, { StoryboardPanel, StoryboardMobileStrip, screenToFrame, STORYBOARD_FRAMES });
