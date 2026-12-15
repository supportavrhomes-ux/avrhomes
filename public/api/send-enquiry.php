<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    $data = $_POST;
}

$honeypot = trim((string)($data['companyWebsite'] ?? $data['_honey'] ?? ''));
if ($honeypot !== '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Spam check failed.']);
    exit;
}

$cleanLine = static function (string $value, int $maxLen): string {
    $value = str_replace(["\r", "\n", "\0"], ' ', $value);
    $value = strip_tags($value);
    return mb_substr(trim($value), 0, $maxLen, 'UTF-8');
};

$name = $cleanLine((string)($data['fullName'] ?? $data['name'] ?? ''), 100);
$phone = $cleanLine((string)($data['phone'] ?? ''), 25);
$email = strtolower($cleanLine((string)($data['email'] ?? ''), 160));
$project = $cleanLine((string)($data['projectName'] ?? $data['project'] ?? 'AVR HOMES'), 120);
$projectSlug = $cleanLine((string)($data['projectSlug'] ?? ''), 80);
$enquiryType = $cleanLine((string)($data['enquiryType'] ?? $data['actionSource'] ?? 'Project Enquiry'), 60);
$originatingPage = $cleanLine((string)($data['originatingPage'] ?? $data['page'] ?? '/'), 200);
$rawMessage = trim(strip_tags(str_replace("\0", '', (string)($data['message'] ?? ''))));
$message = mb_substr($rawMessage !== '' ? $rawMessage : '(No additional message provided)', 0, 1000, 'UTF-8');

if (mb_strlen($name, 'UTF-8') < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/\d{7,}/', preg_replace('/\D+/', '', $phone) ?? '') !== 1) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please enter valid name, phone, and email details.']);
    exit;
}

$to = 'sales@avrhomes.in';
$subject = "AVR HOMES {$enquiryType} - {$project}";

$bodyLines = [
    "New lead submitted on www.avrhomes.in",
    "----------------------------------------",
    "Enquiry Type : {$enquiryType}",
    "Project      : {$project}" . ($projectSlug !== '' ? " ({$projectSlug})" : ''),
    "Name         : {$name}",
    "Phone        : {$phone}",
    "Email        : {$email}",
    "Page         : {$originatingPage}",
    "Submitted At : " . gmdate('Y-m-d H:i:s') . " UTC",
    "",
    "Message:",
    $message,
];
$body = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: AVR HOMES Website <sales@avrhomes.in>',
    "Reply-To: {$name} <{$email}>",
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Mail relay unavailable on server.']);
    exit;
}

echo json_encode([
    'ok' => true,
    'deliveredVia' => 'cpanel_php',
]);
