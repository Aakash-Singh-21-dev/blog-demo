<?php
header('Content-Type: application/json');
require __DIR__ . '/../config/db.php';

$id = isset($_GET['id']) ? (int) $_GET['id'] : 0;

if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid post id']);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT id, title, excerpt, content, author, created_at FROM posts WHERE id = ?");
    $stmt->execute([$id]);
    $post = $stmt->fetch();
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Could not load the post']);
    exit;
}

if (!$post) {
    http_response_code(404);
    echo json_encode(['success' => false, 'message' => 'Post not found']);
    exit;
}

echo json_encode(['success' => true, 'post' => $post]);