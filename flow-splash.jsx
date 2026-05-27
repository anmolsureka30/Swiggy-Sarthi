/* Swiggy Delivery Partner splash — intro animation, then demo guide. */

const SPLASH_INTRO_MS = 3200;

function ScreenSplash({ onStart, onIntroComplete }) {
  const [phase, setPhase] = _us('intro');

  _ue(() => {
    const done = setTimeout(() => {
      setPhase('ready');
      onIntroComplete?.();
    }, SPLASH_INTRO_MS);
    return () => clearTimeout(done);
  }, [onIntroComplete]);

  return (
    <div className="screen-in absolute inset-0 flex flex-col bg-[#FC8019] overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center px-10 pt-8 pb-32">
        <img
          src="swiggy-partner.png"
          alt="Swiggy Partner"
          className={`w-full max-w-[280px] object-contain splash-hero ${phase === 'intro' ? 'splash-hero-intro' : 'splash-hero-ready'}`}
        />
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 p-6 pb-10 bg-gradient-to-t from-black/55 via-black/25 to-transparent z-10 transition-opacity duration-700
          ${phase === 'ready' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      >
        <button
          onClick={onStart}
          className="guide-splash-cta w-full h-14 rounded-2xl bg-white text-[#FC8019] font-bold text-[16px] press shadow-lift flex items-center justify-center gap-2"
        >
          Demo shuru karein
          <ArrowR size={18} stroke="#FC8019"/>
        </button>
        <p className="text-center text-white/85 text-[11px] mt-3 font-medium">
          Onboarding → Crisis → Coaching
        </p>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenSplash, SPLASH_INTRO_MS });
