#!/usr/bin/env php
<?php
/**
 * POST /v1/audio/speech — prints metadata, not full base64 audio.
 */

$apiKey = getenv('SPEECHDUB_API_KEY');
if ($apiKey === false || $apiKey === '') {
    fwrite(STDERR, "Set SPEECHDUB_API_KEY to your sd_live_ key\n");
    exit(1);
}

$base = rtrim(getenv('SPEECHDUB_API_BASE') ?: 'https://api.speechdub.com/v1', '/');
$url = $base . '/audio/speech';

$payload = json_encode([
    'input' => 'This is a short synthesis test.',
    'voice_id' => 'F1',
    'language' => 'en',
], JSON_THROW_ON_ERROR);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
        'Idempotency-Key: demo-speech-' . time(),
    ],
    CURLOPT_POSTFIELDS => $payload,
]);

$response = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($status < 200 || $status >= 300) {
    fwrite(STDERR, (string) $response . "\n");
    exit(1);
}

$data = json_decode($response, true, 512, JSON_THROW_ON_ERROR);
$summary = [
    'audio_format' => $data['audio_format'] ?? null,
    'voice_id' => $data['voice_id'] ?? null,
    'language' => $data['language'] ?? null,
    'billed_credits' => $data['billed_credits'] ?? null,
    'speech_marks_count' => isset($data['speech_marks']) ? count($data['speech_marks']) : 0,
    'audio_base64_chars' => isset($data['audio_data']) ? strlen($data['audio_data']) : 0,
];
echo json_encode($summary, JSON_PRETTY_PRINT) . "\n";
