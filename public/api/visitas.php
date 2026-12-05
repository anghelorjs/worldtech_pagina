<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'POST' && $method !== 'GET') {
    header('Allow: GET, POST');
    http_response_code(405);
    exit;
}

try {
    // Keep the database outside the public document root and between releases.
    $directory = getenv('WT_VISITS_DIR') ?: dirname(__DIR__, 2) . '/worldtech-data';
    if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
        throw new RuntimeException('Storage unavailable');
    }
    $db = new PDO('sqlite:' . $directory . '/visitas.sqlite', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_TIMEOUT => 5,
    ]);
    $db->exec('CREATE TABLE IF NOT EXISTS visitas (id INTEGER PRIMARY KEY, total INTEGER NOT NULL)');
    if ($method === 'POST') {
        $db->exec('INSERT INTO visitas VALUES (1, 1) ON CONFLICT(id) DO UPDATE SET total = total + 1');
    }
    $total = $db->query('SELECT total FROM visitas WHERE id = 1')->fetchColumn();
    echo json_encode(['total' => (int) $total]);
} catch (Throwable $error) {
    error_log('World Tech visits: ' . $error->getMessage());
    http_response_code(503);
    echo json_encode(['error' => 'Contador no disponible']);
}
