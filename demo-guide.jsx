/* Demo coach marks (full viewport) + Sarthi voice speaking panel. */

const GUIDE_STEPS = {
  SPLASH: {
    title: 'Platform demo — guided journey',
    body: 'Pehli baar? Hum aapko step-by-step guide karenge: Onboarding → Crisis → Coaching.',
    cta: 'Shuru karein',
    placement: 'splash-side',
  },
  A1: {
    title: 'Sarthi bol kar sikhata hai',
    body: 'Neeche suniye. Jab ready hon, aage badho.',
    cta: 'Theek hai',
    placement: 'beside-right',
  },
  A3: {
    title: 'Pehle suno, phir chuno',
    body: 'Sarthi sawal bolega — sahi option chuniye.',
    cta: 'Samajh gaya',
    placement: 'beside-right',
  },
  B1: {
    title: 'Crisis button',
    body: 'Orange button dabaye rakho, Hindi mein bolo.',
    cta: 'Try karte hain',
    placement: 'fab-outside',
  },
  B3: {
    title: 'Sarthi ne handle kiya',
    body: 'Restaurant, customer, rating — sab safe.',
    cta: 'Badhiya',
    placement: 'beside-right',
  },
  C1: {
    title: 'Morning coaching',
    body: '2 minute audio — Play dabao.',
    cta: 'Chalao',
    placement: 'beside-right',
  },
};

/** Subtle banner so first-time viewers know this is a guided demo */
function DemoJourneyBanner({ visible }) {
  if (!visible) return null;
  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-[185] pointer-events-none px-4 w-full max-w-[420px]">
      <div className="pointer-events-auto bg-ink-900/92 text-white rounded-full px-4 py-2 shadow-lift flex items-center gap-2.5 border border-white/10">
        <SarthiOrb size={24}/>
        <div className="flex-1 min-w-0 leading-tight">
          <div className="text-[11px] font-bold text-orange-300 uppercase tracking-wider">Guided platform demo</div>
          <div className="text-[12px] text-white/90 truncate">Hum aapko demo journey mein guide karenge</div>
        </div>
      </div>
    </div>
  );
}

function guideCardPosition(placement) {
  const base = 'fixed z-[210] pointer-events-none px-4 max-w-[340px] fade-in';
  switch (placement) {
    case 'center':
      return `${base} left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(340px,calc(100vw-2rem))]`;
    case 'beside-right':
      return `${base} left-1/2 top-[14%] -translate-x-1/2 w-[min(340px,calc(100vw-2rem))] md:left-[calc(50%+min(200px,22vw))] md:translate-x-0 md:top-[16%]`;
    case 'fab-outside':
      return `${base} left-1/2 bottom-[32%] -translate-x-1/2 w-[min(300px,calc(100vw-2rem))] md:left-[calc(50%+min(180px,20vw))] md:bottom-[26%] md:translate-x-0`;
    case 'splash-side':
      return `${base} left-1/2 bottom-[18%] -translate-x-1/2 w-[min(300px,calc(100vw-2rem))] md:left-[calc(50%+min(210px,24vw))] md:top-[22%] md:bottom-auto md:translate-x-0`;
    default:
      return `${base} left-1/2 bottom-[30%] -translate-x-1/2 w-[min(340px,calc(100vw-2rem))] md:left-[calc(50%+min(200px,22vw))] md:translate-x-0`;
  }
}

/** Full laptop viewport overlay — does not clip inside phone frame */
function DemoCoachLayer({ screen, show, onDismiss, onCta }) {
  if (!show) return null;
  const cfg = GUIDE_STEPS[screen];
  if (!cfg?.title) return null;

  return (
    <div className="fixed inset-0 z-[200]">
      <div
        className={`absolute inset-0 ${screen === 'SPLASH' ? 'bg-ink-900/25' : 'bg-ink-900/55 backdrop-blur-[3px]'}`}
        onClick={(e) => e.target === e.currentTarget && onDismiss?.()}
        aria-hidden="true"
      />
      <div className={guideCardPosition(cfg.placement)}>
        <div className="bg-white rounded-2xl p-4 shadow-lift border border-orange-200 pointer-events-auto">
          <div className="flex items-center gap-2 mb-2">
            <SarthiOrb size={28}/>
            <span className="text-[11px] font-bold text-sw-orange uppercase tracking-wider">Sarthi guide</span>
          </div>
          <div className="text-[16px] font-bold text-ink-900 leading-snug">{cfg.title}</div>
          <div className="text-[13px] text-ink-600 mt-2 leading-relaxed">{cfg.body}</div>
          <button
            type="button"
            onClick={onCta}
            className="mt-4 w-full h-12 rounded-xl orb-grad text-white text-[14px] font-semibold press shadow-orb"
          >
            {cfg.cta}
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="mt-2 w-full text-[12px] text-ink-500 font-medium press py-1"
          >
            Skip tip
          </button>
        </div>
      </div>
    </div>
  );
}

/** Floating panel while Sarthi TTS loads or plays */
function SarthiVoicePanel({ phase }) {
  if (!phase || phase === 'idle') return null;

  const loading = phase === 'loading';

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[190] pointer-events-none px-4 w-full max-w-[360px]">
      <div className="pointer-events-auto bg-white rounded-2xl border-2 border-orange-200 shadow-lift px-4 py-3 flex items-center gap-3 voice-panel-in">
        <SarthiOrb size={44} listening={!loading}/>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[14px] font-bold text-sarthi-deep">Sarthi</span>
            {loading ? (
              <span className="text-[10px] font-semibold text-sw-orange animate-pulse">Connecting…</span>
            ) : (
              <SpeakingDots color="#FC8019" size={12}/>
            )}
          </div>
          <div className="text-[12px] text-ink-600 mt-0.5 leading-snug">
            {loading
              ? 'Awaaz taiyaar ho rahi hai — ek second…'
              : 'Bol raha hai — suniye…'}
          </div>
        </div>
        <div className="flex items-end gap-0.5 h-8 shrink-0">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={loading ? 'voice-bar-loading' : 'wave-bar'}
              style={{
                width: 4,
                height: 10 + (i % 3) * 6,
                background: 'linear-gradient(180deg, #FFB07A, #FC8019)',
                borderRadius: 99,
                animationDelay: `${i * 80}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function B2SpeakPrompt({ visible, phase }) {
  if (!visible) return null;
  const line = DEMO.B2_PROMPT_HI;
  const en = DEMO.B2_PROMPT_EN;

  return (
    <div className="absolute inset-x-4 top-16 z-[45] pointer-events-none">
      <div className="rounded-2xl bg-white border-2 border-sw-orange shadow-lift p-4 pointer-events-auto fade-in">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-orange-100 grid place-items-center shrink-0">
            <Mic size={16} stroke="#FC8019"/>
          </div>
          <div className="flex-1">
            <div className="text-[10px] font-bold text-sw-orange uppercase tracking-wider">
              {phase === 'recording' ? 'Demo · Boliye (mic on)' : phase === 'processing' ? 'Samajh rahe hain…' : 'Demo · Ab boliye'}
            </div>
            <div className="text-[12px] text-ink-500 mt-0.5">
              Button dabaye rakho, yeh line bolo — Sarthi sunega
            </div>
          </div>
        </div>
        <div className="mt-3 rounded-xl bg-orange-50 border border-orange-100 p-3">
          <div className="text-[11px] font-semibold text-orange-800 uppercase tracking-wide mb-1">Aapko yeh bolna hai:</div>
          <div className="text-[15px] font-semibold text-ink-900 leading-snug deva">{line}</div>
          <div className="text-[11px] text-ink-500 mt-1.5">{en}</div>
        </div>
        {phase === 'recording' && (
          <div className="mt-2 flex items-center gap-2 text-[11px] text-sw-orange-dark font-medium">
            <span className="w-2 h-2 rounded-full bg-sw-orange animate-pulse"/>
            STT sun raha hai — chhodne par Sarthi jawab dega
          </div>
        )}
      </div>
    </div>
  );
}

function AgentActionTimeline({ actions, visibleCount }) {
  return (
    <div className="mt-2.5 space-y-2">
      {actions.map((r, i) => {
        const done = i < visibleCount;
        const active = i === visibleCount && visibleCount < actions.length;
        return (
          <div
            key={i}
            className={`flex items-start gap-2.5 rounded-xl p-2.5 transition-all duration-300
              ${done ? 'bg-orange-50/80' : active ? 'bg-orange-100/60 animate-pulse' : 'bg-ink-50/50 opacity-50'}`}
          >
            <div
              className={`w-7 h-7 rounded-full grid place-items-center shrink-0
                ${done ? 'bg-sw-orange' : active ? 'bg-orange-200' : 'bg-ink-200'}`}
            >
              {done ? (
                <Check size={14} stroke="#fff" sw={2.5}/>
              ) : active ? (
                <span className="inline-block" style={{ animation: 'spin 1s linear infinite' }}>
                  <Bolt size={14} stroke="#FC8019"/>
                </span>
              ) : (
                <span className="text-[10px] text-ink-400">{i + 1}</span>
              )}
            </div>
            <div className="flex-1 leading-tight min-w-0">
              {active && (
                <div className="text-[10px] font-semibold text-sw-orange-dark mb-0.5">
                  Sarthi intelligently handling…
                </div>
              )}
              <div className={`text-[12px] font-semibold deva ${done ? 'text-orange-900' : 'text-ink-500'}`}>
                {r.hi}
              </div>
              {r.en ? <div className="text-[10px] text-ink-500">{r.en}</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

Object.assign(window, {
  GUIDE_STEPS,
  DemoCoachLayer,
  DemoJourneyBanner,
  SarthiVoicePanel,
  B2SpeakPrompt,
  AgentActionTimeline,
});
