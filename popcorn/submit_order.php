<?php
include 'db.php';

$data = json_decode(file_get_contents("php://input"));

$name = $data->customer_name;
$product_id = $data->product_id;
$quantity = $data->quantity;
$total = $data->total_price;

$sql = "INSERT INTO orders (customer_name, product_id, quantity, total_price) 
        VALUES ('$name', $product_id, $quantity, $total)";

if ($conn->query($sql) === TRUE) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}

$conn->close();
?>