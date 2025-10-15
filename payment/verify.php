<?php
// Include the Razorpay PHP library
require('razorpay-php/Razorpay.php');
require("config.php");
require ("../vendor/autoload.php");
require ("../api/db.php");
use Razorpay\Api\Api;
use Ahc\Jwt\JWT;



// Initialize Razorpay with your key and secret
// $api_key = 'rzp_test_Y2wy8t1wD1AFaA';
// $api_secret = 'zSqRMpIa2ljBBpkieFYGmfLa';

$api = new Api($api_key, $api_secret);

// Check if payment is successful
$success = true;

$error = null;

// Get the payment ID and the signature from the callback
$payment_id = $_POST['razorpay_payment_id'];
$razorpay_signature = $_POST['razorpay_signature'];

$token = $_GET['token'];
$productid= $_GET['productid'];




$jwt = new JWT($userkey,'HS256',3600,10);

try{
  $payload = $jwt->decode($token);
  // print_r($payload);
  if ($payload['data']->role=="user") {
    $emailId = $payload['data']->email;
    $sqlcode = "SELECT * FROM registration WHERE email='$emailId'";
      $res = $db->query($sqlcode);
      if ($res->num_rows>0) {
        $data = $res->fetch_assoc();
        $userid = $data['id'];


      }else {
        header("Location:http://localhost/php/project/eCommarce/webpages/carts.php");
      }
  }else {
    header("Location:http://localhost/php/project/eCommarce/webpages/carts.php");
  }
}catch (\Exception $e){
  http_response_code(401);
  $msg = ["isVerify"=>false,"msg"=>"Unauthorised User"];
  echo json_encode($msg);
}

$paymentid = $_POST['razorpay_order_id'];
$sqlcode = "SELECT * FROM purchesh WHERE payment_id='$paymentid'";
$res  = $db->query($sqlcode);
if ($res->num_rows>0) {
header("Location:http://localhost/php/project/eCommarce/payment/index.php");
}else {
  try {
      // Verify the payment
      $attributes = array(
          'razorpay_order_id' => $_POST['razorpay_order_id'],
          'razorpay_payment_id' => $payment_id,
          'razorpay_signature' => $razorpay_signature
      );
      $api->utility->verifyPaymentSignature($attributes);
  } catch (\Razorpay\Api\Errors\SignatureVerificationError $e) {
      $success = false;
      $error = 'Razorpay Signature Verification Failed';
  }

  if ($success) {
      // Payment is successful, update your database or perform other actions

      // Fetch the payment details
      $payment = $api->payment->fetch($payment_id);

      // You can access payment details like $payment->amount, $payment->status, etc.
      $amount_paid = $payment->amount / 100; // Convert amount from paise to rupees

      $indsertCode = "INSERT INTO purchesh (userid,productid,payment_id,paid_amount,pay_mode)VALUES('$userid','$productid','$payment_id','$amount_paid','online')";
      $res = $db->query($indsertCode);

      if ($res) {
        header("Location:http://localhost/php/project/eCommarce/payment/success.html");
      }else {
        echo "somthing wrong";
      }


  } else {
      // Payment failed, handle accordingly
      header("Location:http://localhost/php/project/eCommarce/payment/error.php");
      // echo "Payment Failed! Error: $error";
  }
}


?>
