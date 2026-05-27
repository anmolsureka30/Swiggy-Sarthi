const SARVAM_STT_URL = 'https://api.sarvam.ai/speech-to-text';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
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

  const audioBase64 = body?.audioBase64;
  if (!audioBase64) {
    return res.status(400).json({ error: 'Missing audioBase64' });
  }

  try {
    const fileBuffer = Buffer.from(audioBase64, 'base64');
    if (fileBuffer.length < 500) {
      return res.status(400).json({ error: 'Audio too short' });
    }

    const mime = body.mime || 'audio/webm';
    const ext = mime.includes('wav') ? 'wav' : mime.includes('mp4') ? 'm4a' : 'webm';

    const form = new FormData();
    form.append('file', new Blob([fileBuffer], { type: mime }), `recording.${ext}`);
    form.append('model', 'saaras:v3');
    form.append('language_code', 'hi-IN');
    form.append('mode', 'codemix');

    const upstream = await fetch(SARVAM_STT_URL, {
      method: 'POST',
      headers: {
        'api-subscription-key': apiKey,
      },
      body: form,
    });

    const data = await upstream.json().catch(() => ({}));

    if (!upstream.ok) {
      console.error('Sarvam STT error:', upstream.status, data);
      return res.status(upstream.status).json({
        error: 'STT upstream failed',
        detail: data,
      });
    }

    const transcript =
      data.transcript ||
      data.text ||
      data?.data?.transcript ||
      '';

    return res.status(200).json({
      transcript: String(transcript).trim(),
      language_code: data.language_code || 'hi-IN',
      request_id: data.request_id,
    });
  } catch (err) {
    console.error('STT proxy error:', err);
    return res.status(502).json({ error: 'STT proxy failed', message: err.message });
  }
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '4mb',
    },
  },
};
