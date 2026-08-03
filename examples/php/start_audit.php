#!/usr/bin/env php
<?php
/**
 * POST /v1/sites/{siteId}/audits — requires PHP 8+ with curl extension.
 */

$apiKey = getenv('CRAWLCAT_API_KEY');
if ($apiKey === false || $apiKey === '') {
    fwrite(STDERR, "Set CRAWLCAT_API_KEY to your sd_live_ key\n");
    exit(1);
}

$siteId = getenv('CRAWLCAT_SITE_ID');
if ($siteId === false || $siteId === '') {
    fwrite(STDERR, "Set CRAWLCAT_SITE_ID to a site UUID from GET /v1/sites\n");
    exit(1);
}

$base = rtrim(getenv('CRAWLCAT_API_BASE') ?: 'https://api.crawl.cat/v1', '/');
$url = $base . '/sites/' . rawurlencode($siteId) . '/audits';

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => '{}',
]);

$response = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($status < 200 || $status >= 300) {
    fwrite(STDERR, (string) $response . "\n");
    exit(1);
}

echo json_encode(json_decode($response, true, 512, JSON_THROW_ON_ERROR), JSON_PRETTY_PRINT) . "\n";
