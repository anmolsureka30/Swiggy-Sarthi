const SARVAM_TTS_URL = 'https://api.sarvam.ai/text-to-speech/stream';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'SARVAM_API_KEY is not configured' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON body' });
    }
  }

  const text = body?.text?.trim();
  if (!text) {
    return res.status(400).json({ error: 'Missing text' });
  }

  if (text.length > 3500) {
    return res.status(400).json({ error: 'Text exceeds 3500 character limit' });
  }

  try {
    const upstream = await fetch(SARVAM_TTS_URL, {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        target_language_code: body.target_language_code || 'hi-IN',
        speaker: body.speaker || 'ashutosh',
        model: body.model || 'bulbul:v3',
        pace: body.pace ?? 1.1,
        speech_sample_rate: body.speech_sample_rate ?? 22050,
        output_audio_codec: body.output_audio_codec || 'mp3',
        enable_preprocessing: body.enable_preprocessing !== false,
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text();
      console.error('Sarvam TTS error:', upstream.status, errText);
      return res.status(upstream.status).json({
        error: 'TTS upstream failed',
        detail: errText.slice(0, 500),
      });
    }

    const contentType = upstream.headers.get('content-type') || 'audio/mpeg';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'no-store');

    const buffer = await upstream.arrayBuffer();
    return res.status(200).send(Buffer.from(buffer));
  } catch (err) {
    console.error('TTS proxy error:', err);
    return res.status(502).json({ error: 'TTS proxy failed', message: err.message });
  }
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
};
