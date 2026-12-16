<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/../config/db.php';

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Only logged-in users can send feedback
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Please log in to send feedback',
        'login_required' => true
    ]);
    exit;
}

$data    = json_decode(file_get_contents('php://input'), true);
$name    = trim($data['name'] ?? '');
$message = trim($data['message'] ?? '');
$email   = $_SESSION['user_email'];   // always from the session, never from the form

// Validation
if ($name === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill in all fields']);
    exit;
}

if (mb_strlen($name) > 100) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Name is too long (max 100 characters)']);
    exit;
}

if (mb_strlen($message) < 10) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Message must be at least 10 characters']);
    exit;
}

if (mb_strlen($message) > 2000) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Message is too long (max 2000 characters)']);
    exit;
}

// Save to the database
try {
    $stmt = $pdo->prepare("INSERT INTO feedback (name, email, message) VALUES (?, ?, ?)");
    $stmt->execute([$name, $email, $message]);
    echo json_encode(['success' => true, 'message' => 'Thank you! Your feedback has been sent.']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not save your feedback. Please try again.']);
}