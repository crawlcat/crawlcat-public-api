#!/usr/bin/env php
<?php
/**
 * POST /v1/sites — requires PHP 8+ with curl extension.
 */

$apiKey = getenv('CRAWLCAT_API_KEY');
if ($apiKey === false || $apiKey === '') {
    fwrite(STDERR, "Set CRAWLCAT_API_KEY to your sd_live_ key\n");
    exit(1);
}

$siteUrl = getenv('CRAWLCAT_SITE_URL') ?: 'https://example.com';
$base = rtrim(getenv('CRAWLCAT_API_BASE') ?: 'https://api.crawl.cat/v1', '/');
$url = $base . '/sites';

$payload = json_encode(['url' => $siteUrl], JSON_THROW_ON_ERROR);

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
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
