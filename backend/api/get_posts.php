<?php
header('Content-Type: application/json');
require __DIR__ . '/../config/db.php';

try {
    $stmt = $pdo->query(
        "SELECT id, title, excerpt, author, created_at
         FROM posts
         ORDER BY created_at DESC, id DESC"
    );
    echo json_encode(['success' => true, 'posts' => $stmt->fetchAll()]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not load posts']);
}