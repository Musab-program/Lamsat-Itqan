<?php
/**
 * Server-side persistence endpoint for Hostinger / PHP shared hosting.
 * Saves validated Google Ads, GA4, GTM, and Search Console configuration
 * directly to tracking-config.json so all visitors receive the live tags.
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['success' => false, 'error' => 'Method Not Allowed']);
  exit;
}

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody, true);

if (!is_array($payload) || !isset($payload['config']) || !is_array($payload['config'])) {
  http_response_code(400);
  echo json_encode(['success' => false, 'error' => 'Invalid JSON payload']);
  exit;
}

$adminHash = isset($payload['adminHash']) ? trim((string)$payload['adminHash']) : '';
if (!preg_match('/^[a-f0-9]{64}$/i', $adminHash)) {
  http_response_code(403);
  echo json_encode(['success' => false, 'error' => 'Unauthorized admin hash']);
  exit;
}

$hashFile = __DIR__ . '/.htadmin_hash';
if (file_exists($hashFile)) {
  $storedHash = trim((string)file_get_contents($hashFile));
  if ($storedHash !== '' && !hash_equals(strtolower($storedHash), strtolower($adminHash))) {
    http_response_code(403);
    echo json_encode(['success' => false, 'error' => 'Admin authentication mismatch']);
    exit;
  }
} else {
  @file_put_contents($hashFile, strtolower($adminHash), LOCK_EX);
}

// If admin is rotating password
if (isset($payload['newAdminHash']) && preg_match('/^[a-f0-9]{64}$/i', (string)$payload['newAdminHash'])) {
  @file_put_contents($hashFile, strtolower((string)$payload['newAdminHash']), LOCK_EX);
}

$cfg = $payload['config'];

function clean_pattern($val, $pattern, $maxLen = 80) {
  $str = trim((string)$val);
  $str = preg_replace($pattern, '', $str);
  return substr($str, 0, $maxLen);
}

$cleanConfig = [
  'enabled' => !empty($cfg['enabled']),
  'googleSearchConsoleVerification' => clean_pattern($cfg['googleSearchConsoleVerification'] ?? '', '/[^A-Za-z0-9_-]/', 100),
  'gtmId' => strtoupper(clean_pattern($cfg['gtmId'] ?? '', '/[^A-Za-z0-9-]/', 25)),
  'ga4Id' => strtoupper(clean_pattern($cfg['ga4Id'] ?? '', '/[^A-Za-z0-9-]/', 25)),
  'googleAdsId' => strtoupper(clean_pattern($cfg['googleAdsId'] ?? '', '/[^A-Za-z0-9-]/', 25)),
  'googleAdsConversionLabel' => clean_pattern($cfg['googleAdsConversionLabel'] ?? '', '/[^A-Za-z0-9_-]/', 45),
  'googleAdsWhatsAppLabel' => clean_pattern($cfg['googleAdsWhatsAppLabel'] ?? '', '/[^A-Za-z0-9_-]/', 45),
  'googleAdsCallLabel' => clean_pattern($cfg['googleAdsCallLabel'] ?? '', '/[^A-Za-z0-9_-]/', 45),
  'googleAdsFormLabel' => clean_pattern($cfg['googleAdsFormLabel'] ?? '', '/[^A-Za-z0-9_-]/', 45),
  'metaPixelId' => clean_pattern($cfg['metaPixelId'] ?? '', '/[^0-9]/', 25),
  'tiktokPixelId' => clean_pattern($cfg['tiktokPixelId'] ?? '', '/[^A-Za-z0-9_-]/', 30),
  'trackWhatsApp' => isset($cfg['trackWhatsApp']) ? (bool)$cfg['trackWhatsApp'] : true,
  'trackCalls' => isset($cfg['trackCalls']) ? (bool)$cfg['trackCalls'] : true,
  'trackForms' => isset($cfg['trackForms']) ? (bool)$cfg['trackForms'] : true,
];

$configPath = __DIR__ . '/tracking-config.json';
$jsonOutput = json_encode($cleanConfig, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);

if (@file_put_contents($configPath, $jsonOutput, LOCK_EX) === false) {
  http_response_code(500);
  echo json_encode(['success' => false, 'error' => 'Failed to write tracking-config.json']);
  exit;
}

// Also inject/update static <meta name="google-site-verification"> in index.html for non-JS Googlebot verification
$gscToken = $cleanConfig['googleSearchConsoleVerification'];
$indexPath = __DIR__ . '/index.html';
if ($gscToken !== '' && file_exists($indexPath) && is_writable($indexPath)) {
  $html = @file_get_contents($indexPath);
  if (is_string($html) && $html !== '') {
    $metaTag = '<meta name="google-site-verification" content="' . htmlspecialchars($gscToken, ENT_QUOTES, 'UTF-8') . '"/>';
    if (preg_match('/<meta\s+name=["\']google-site-verification["\'][^>]*>/i', $html)) {
      $updatedHtml = preg_replace('/<meta\s+name=["\']google-site-verification["\'][^>]*>/i', $metaTag, $html, 1);
    } else {
      $updatedHtml = preg_replace('/<head([^>]*)>/i', '<head$1>' . $metaTag, $html, 1);
    }
    if (is_string($updatedHtml) && $updatedHtml !== $html) {
      @file_put_contents($indexPath, $updatedHtml, LOCK_EX);
    }
  }
}

echo json_encode([
  'success' => true,
  'mode' => 'server',
  'config' => $cleanConfig,
]);
