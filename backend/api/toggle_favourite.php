<?php
session_start();
header('Content-Type: application/json');
require __DIR__ . '/../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Please log in to add favourites',
        'login_required' => true
    ]);
    exit;
}

$data   = json_decode(file_get_contents('php://input'), true);
$postId = (int) ($data['post_id'] ?? 0);
$userId = (int) $_SESSION['user_id'];

if ($postId <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid post id']);
    exit;
}

try {
    // Does the post exist?
    $stmt = $pdo->prepare("SELECT id FROM posts WHERE id = ?");
    $stmt->execute([$postId]);
    if (!$stmt->fetch()) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Post not found']);
        exit;
    }

    // Is it already a favourite?
    $stmt = $pdo->prepare("SELECT 1 FROM favourites WHERE user_id = ? AND post_id = ?");
    $stmt->execute([$userId, $postId]);

    if ($stmt->fetch()) {
        $pdo->prepare("DELETE FROM favourites WHERE user_id = ? AND post_id = ?")
            ->execute([$userId, $postId]);
        $favourited = false;
    } else {
        $pdo->prepare("INSERT INTO favourites (user_id, post_id) VALUES (?, ?)")
            ->execute([$userId, $postId]);
        $favourited = true;
    }

    echo json_encode([
        'success'    => true,
        'favourited' => $favourited,
        'message'    => $favourited ? 'Blog added to favourites' : 'Blog removed from favourites'
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Something went wrong. Please try again.']);
}