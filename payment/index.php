<?php

require ("../api/db.php");
require('razorpay-php/Razorpay.php');
use Razorpay\Api\Api;

require("config.php");
$productid = $_GET['productid'];
$token = $_GET['token'];
$qty = $_GET['qty'];

$sqlcode = "SELECT * FROM products WHERE id ='$productid'";
$res= $db->query($sqlcode);
$price= 0;
if($res->num_rows>0){
  $data = $res->fetch_assoc();
  $price = $data['product_price'];
  $price= $price*$qty;
}else {
  header("Location:http://localhost/php/project/eCommarce/webpages/carts.php");
}

$api = new Api($api_key, $api_secret);
// Create an order
$order = $api->order->create([
    'amount' => $price*100, // amount in paise (100 paise = 1 rupee)
    'currency' => 'INR',
    'receipt' => 'order_receipt_12asa3'
]);
// Get the order ID
$order_id = $order->id;

// Set your callback URL
$callback_url = "http://localhost/php/project/eCommarce/payment/verify.php?token=".$token."&&productid=".$productid;

// Include Razorpay Checkout.js library
echo '<script src="https://checkout.razorpay.com/v1/checkout.js"></script>';

// Create a payment button with Checkout.js


// Add a script to handle the payment
echo '<script>

        var options = {
            key: "' . $api_key . '",
            amount: ' . $order->amount . ',
            currency: "' . $order->currency . '",
            name: "AIW PROGRRAMING INSTITUTE",
            description: "Payment for your order",
            image: "https://cdn.razorpay.com/logos/GhRQcyean79PqE_medium.png",
            order_id: "' . $order_id . '",
            theme:
            {
                "color": "#738276"
            },
            callback_url: "' . $callback_url . '"
        };
        var rzp = new Razorpay(options);
        rzp.open();

</script>';
?>
