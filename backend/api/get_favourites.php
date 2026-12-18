<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/../config/db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Please log in to see your favourites',
        'login_required' => true
    ]);
    exit;
}

try {
    $stmt = $pdo->prepare(
        "SELECT p.id, p.title, p.excerpt, p.author, p.created_at
         FROM favourites f
         JOIN posts p ON p.id = f.post_id
         WHERE f.user_id = ?
         ORDER BY f.created_at DESC, p.id DESC"
    );
    $stmt->execute([$_SESSION['user_id']]);
    echo json_encode(['success' => true, 'posts' => $stmt->fetchAll()]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not load favourites']);
}