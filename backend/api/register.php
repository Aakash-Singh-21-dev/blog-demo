<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/../config/db.php';
require __DIR__ . '/../helpers/validate.php';

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$data     = json_decode(file_get_contents('php://input'), true);
$name     = trim($data['name'] ?? '');
$email    = strtolower(trim($data['email'] ?? ''));
$password = $data['password'] ?? '';

// Validation
if ($name === '' || $email === '' || $password === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill in all fields']);
    exit;
}

if (mb_strlen($name) > 100) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Name is too long (max 100 characters)']);
    exit;
}

if (!is_valid_email($email)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter a real email address']);
    exit;
}

if (strlen($password) < 8) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Password must be at least 8 characters']);
    exit;
}

if (strlen($password) > 72) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Password is too long (max 72 characters)']);
    exit;
}

// Save the new user
try {
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $stmt->execute([$name, $email, $hash]);
    $id = (int) $pdo->lastInsertId();
} catch (PDOException $e) {
    // 1062 = MySQL's "duplicate entry" error (the email is already taken)
    if (($e->errorInfo[1] ?? 0) === 1062) {
        http_response_code(409);
        echo json_encode(['success' => false, 'message' => 'This email is already registered']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Could not create your account. Please try again.']);
    }
    exit;
}

// Log the new user in straight away
session_regenerate_id(true);
$_SESSION['user_id']    = $id;
$_SESSION['user_name']  = $name;
$_SESSION['user_email'] = $email;

http_response_code(201);
echo json_encode([
    'success' => true,
    'message' => 'Account created',
    'user'    => ['id' => $id, 'name' => $name, 'email' => $email]
]);