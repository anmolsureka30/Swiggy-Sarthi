/* Client voice I/O — Sarvam via /api proxy. No API keys in browser. */

const Voice = (() => {
  let currentAudio = null;
  let currentAbort = null;
  let mediaStream = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let audioContext = null;
  let analyser = null;
  let analyserRaf = null;
  const preloadCache = new Map();
  const preloadPromises = new Map();
  const listeners = new Set();
  let speakGeneration = 0;
  let audioUnlocked = false;

  function emit(phase) {
    listeners.forEach((fn) => {
      try { fn({ phase }); } catch { /* ignore */ }
    });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function apiBase() {
    return '';
  }

  async function fetchTtsBlob(text, signal) {
    const key = text.slice(0, 120);
    if (preloadCache.has(key)) return preloadCache.get(key);

    const pending = preloadPromises.get(key);
    if (pending) return pending;

    const promise = (async () => {
      const res = await fetch(`${apiBase()}/api/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal,
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `TTS failed (${res.status})`);
      }
      const blob = await res.blob();
      preloadCache.set(key, blob);
      return blob;
    })();

    preloadPromises.set(key, promise);
    try {
      return await promise;
    } finally {
      preloadPromises.delete(key);
    }
  }

  function unlockAudio() {
    if (audioUnlocked) return;
    try {
      const silent = new Audio('data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAABhgC7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7//////////////////////////////////////////////////////////////////8AAAAATGF2YzU4LjEzAAAAAAAAAAAAAAAAJAAAAAAAAAAAAYYNbtV0AAAAAAAAAAAAAAAAAAAAAP/7UMQAA8AAAaQAAAAgAAA0gAAABExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UMQZI8AAAaQAAAAgAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==');
      silent.volume = 0.01;
      silent.play().then(() => { silent.pause(); audioUnlocked = true; }).catch(() => {});
    } catch { /* ignore */ }
  }

  function stopSpeaking() {
    speakGeneration += 1;
    if (currentAbort) {
      currentAbort.abort();
      currentAbort = null;
    }
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.src = '';
      currentAudio = null;
    }
    emit('idle');
  }

  async function playBlob(blob, { onReady, onStart, onEnd, onError } = {}) {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.src = '';
      currentAudio = null;
    }

    return new Promise((resolve) => {
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.preload = 'auto';
      currentAudio = audio;

      const cleanup = () => {
        URL.revokeObjectURL(url);
        if (currentAudio === audio) currentAudio = null;
      };

      const fireReady = () => {
        if (audio.duration && isFinite(audio.duration)) onReady?.(audio);
      };

      audio.addEventListener('loadedmetadata', fireReady, { once: true });
      audio.addEventListener('durationchange', fireReady);

      audio.onplay = () => {
        emit('speaking');
        fireReady();
        onStart?.(audio);
      };
      audio.onended = () => {
        cleanup();
        emit('idle');
        onEnd?.();
        resolve({ ok: true });
      };
      audio.onerror = () => {
        cleanup();
        emit('idle');
        const err = new Error('Audio playback failed');
        onError?.(err);
        resolve({ ok: false, error: err });
      };

      audio.play().catch((err) => {
        cleanup();
        emit('idle');
        onError?.(err);
        resolve({ ok: false, error: err });
      });
    });
  }

  async function speak(text, callbacks = {}) {
    if (!text?.trim()) return { ok: false };

    unlockAudio();
    const gen = ++speakGeneration;
    const controller = new AbortController();
    currentAbort = controller;

    try {
      emit('loading');
      callbacks.onLoading?.();
      const blob = await fetchTtsBlob(text.trim(), controller.signal);
      if (gen !== speakGeneration || controller.signal.aborted) {
        emit('idle');
        return { ok: false, aborted: true };
      }

      return await playBlob(blob, {
        onReady: callbacks.onReady,
        onStart: callbacks.onStart,
        onEnd: callbacks.onEnd,
        onError: callbacks.onError,
      });
    } catch (err) {
      emit('idle');
      if (err.name === 'AbortError') return { ok: false, aborted: true };
      callbacks.onError?.(err);
      return { ok: false, error: err };
    } finally {
      if (currentAbort === controller) currentAbort = null;
    }
  }

  function preload(texts) {
    const list = (Array.isArray(texts) ? texts : [texts]).filter(Boolean);
    list.forEach((t) => {
      fetchTtsBlob(t).catch(() => {});
    });
  }

  async function startListening() {
    recordedChunks = [];
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, sampleRate: 16000 },
    });
    mediaStream = stream;

    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaStreamSource(stream);
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 64;
    source.connect(analyser);

    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';

    mediaRecorder = new MediaRecorder(stream, { mimeType });
    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };
    mediaRecorder.start(200);

    return { mimeType };
  }

  function getAnalyserLevels(barCount = 7) {
    if (!analyser) return Array(barCount).fill(0.3);
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    const step = Math.floor(data.length / barCount);
    return Array.from({ length: barCount }, (_, i) => {
      let sum = 0;
      for (let j = 0; j < step; j++) sum += data[i * step + j] || 0;
      return Math.min(1, sum / step / 180);
    });
  }

  function stopListening() {
    return new Promise((resolve) => {
      if (!mediaRecorder || mediaRecorder.state === 'inactive') {
        cleanupStream();
        resolve({ blob: null, mimeType: 'audio/webm' });
        return;
      }
      const mimeType = mediaRecorder.mimeType || 'audio/webm';
      mediaRecorder.onstop = async () => {
        const blob = recordedChunks.length
          ? new Blob(recordedChunks, { type: mimeType })
          : null;
        cleanupStream();
        resolve({ blob, mimeType });
      };
      try {
        mediaRecorder.stop();
      } catch {
        cleanupStream();
        resolve({ blob: null, mimeType });
      }
    });
  }

  function cleanupStream() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => t.stop());
      mediaStream = null;
    }
    if (audioContext) {
      audioContext.close().catch(() => {});
      audioContext = null;
    }
    analyser = null;
    mediaRecorder = null;
    recordedChunks = [];
  }

  async function transcribe(blob, mimeType = 'audio/webm') {
    if (!blob || blob.size < 500) {
      return { transcript: '', fallback: true };
    }

    const buffer = await blob.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let binary = '';
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }

    const res = await fetch(`${apiBase()}/api/stt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ audioBase64: btoa(binary), mime }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `STT failed (${res.status})`);
    }

    const data = await res.json();
    return {
      transcript: data.transcript || '',
      fallback: !data.transcript,
    };
  }

  function splitWords(text) {
    return text.split(/(\s+)/).filter((w) => w.trim().length > 0);
  }

  function cancelListening() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try { mediaRecorder.stop(); } catch { /* ignore */ }
    }
    cleanupStream();
  }

  return {
    speak,
    stopSpeaking,
    preload,
    unlockAudio,
    subscribe,
    startListening,
    stopListening,
    cancelListening,
    transcribe,
    getAnalyserLevels,
    splitWords,
    getCurrentAudio: () => currentAudio,
  };
})();

Object.assign(window, { Voice });
