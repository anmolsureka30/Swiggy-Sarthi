/* Scripted demo copy — no LLM. Shorter lines for faster TTS + easier reading. */

const DEMO = {
  A1_WELCOME:
    'नमस्ते राजेश। Main Sarthi hoon — aapka co-pilot. Agle nabbe minute mein earning shuru karte hain.',

  A2_LICENSE: 'Pehle license dikhao, face up.',
  A2_AADHAAR: 'Shabaash! Ab Aadhaar.',
  A2_DONE: 'Ho gaya. Aage badho.',

  A3_EXPLAIN_WRONG:
    'Achha try, lekin option c best hai — delay dabao, escalate karo. Rating safe.',

  A3_EXPLAIN_RIGHT:
    'Bilkul sahi! Delay dabao, escalate karo — top partners yahi karte hain.',

  B2_PROMPT_HI:
    'भाई, restaurant order नहीं दे रहा, abhi banana बाकी है। मैं क्या करूं?',

  B2_PROMPT_EN: 'Hold button & say this line.',

  A4_COMPLETE:
    'Training complete. Orange button dabao — Sarthi hamesha saath hai.',

  A5_CONGRATS: 'Welcome Rajesh! Pehla shift confirm. All the best!',

  B2_FALLBACK_WORDS: [
    'भाई,', 'restaurant', 'order', 'नहीं', 'दे', 'रहा,', 'banana', 'बाकी', 'है।', 'क्या', 'करूं?',
  ],

  B3_SPEECH:
    'Rajesh, tension mat lo. Restaurant ko order ready dabao. Paanch minute nahi toh escalate. Baaki main sambhal lunga — manager notify, customer SMS, rating safe.',

  C2_COACHING:
    'Kal raat gussa customer — shaant raho. Sir ya madam se shuru karo. Gaali ho toh Sarthi incident file karo. Top partners yahi karte hain.',
};

const SCENARIO_TTS = {
  0: {
    question: 'Restaurant order ready nahi. Das minute aur. Tum kya karoge?',
    explainWrong: DEMO.A3_EXPLAIN_WRONG,
    explainRight: DEMO.A3_EXPLAIN_RIGHT,
  },
  1: {
    question: 'Customer gussa hai, late bol raha hai. Pehla reaction?',
    explainWrong: 'Shaant raho. Sorry bolo, address confirm — option b best.',
    explainRight: 'Sahi! Shaant raho, sorry sir bolo. Gaali ho toh Sarthi incident file karega.',
  },
  2: {
    question: 'GPS galat jagah. Customer phone nahi utha raha. Kya karoge?',
    explainWrong: 'Time mat barbaado — Sarthi se address fix karwao.',
    explainRight: 'Sahi! Sarthi customer ko call karke location theek karega.',
  },
};

Object.assign(window, { DEMO, SCENARIO_TTS });
