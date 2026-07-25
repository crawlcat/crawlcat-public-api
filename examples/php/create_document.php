#!/usr/bin/env php
<?php
/**
 * POST /v1/documents — requires PHP 8+ with curl extension.
 */

$apiKey = getenv('SPEECHDUB_API_KEY');
if ($apiKey === false || $apiKey === '') {
    fwrite(STDERR, "Set SPEECHDUB_API_KEY to your sd_live_ key\n");
    exit(1);
}

$base = rtrim(getenv('SPEECHDUB_API_BASE') ?: 'https://api.speechdub.com/v1', '/');
$url = $base . '/documents';

$payload = json_encode([
    'title' => 'API demo',
    'language' => 'en',
    'text' => 'Hello from the Speechdub API. This document appears in your library.',
], JSON_THROW_ON_ERROR);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
        'Idempotency-Key: demo-create-' . time(),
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

echo json_encode(json_decode($response, true, 512, JSON_THROW_ON_ERROR), JSON_PRETTY_PRINT) . "\n";
