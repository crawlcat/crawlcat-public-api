#!/usr/bin/env npx tsx
/**
 * POST /v1/audio/speech — run: npx tsx synthesize_speech.ts
 */

const apiKey = process.env.SPEECHDUB_API_KEY;
const base = (process.env.SPEECHDUB_API_BASE ?? "https://api.speechdub.com/v1").replace(
  /\/$/,
  ""
);

if (!apiKey) {
  console.error("Set SPEECHDUB_API_KEY to your sd_live_ key");
  process.exit(1);
}

type SpeechResponse = {
  audio_format?: string;
  voice_id?: string;
  language?: string;
  billed_credits?: number;
  speech_marks?: unknown[];
  audio_data?: string;
};

const res = await fetch(`${base}/audio/speech`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    "Idempotency-Key": `demo-speech-${Date.now()}`,
  },
  body: JSON.stringify({
    input: "This is a short synthesis test.",
    voice_id: "F1",
    language: "en",
  }),
});

const text = await res.text();
if (!res.ok) {
  console.error(text);
  process.exit(1);
}

const data = JSON.parse(text) as SpeechResponse;
console.log(
  JSON.stringify(
    {
      audio_format: data.audio_format,
      voice_id: data.voice_id,
      language: data.language,
      billed_credits: data.billed_credits,
      speech_marks_count: data.speech_marks?.length ?? 0,
      audio_base64_chars: data.audio_data?.length ?? 0,
    },
    null,
    2
  )
);
