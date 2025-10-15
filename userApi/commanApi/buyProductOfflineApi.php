<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require("../../api/db.php");
$jwt = new JWT($userkey,'HS256',3600,10);
$token = $_POST['token'];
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
        $productid = $_POST['productid'];
        $pincode = $_POST['pincode'];
        $checkarea = "SELECT * FROM delivery_area WHERE pincode='$pincode'";
        $checres = $db->query($checkarea);
        if ($checres->num_rows==0) {
          http_response_code(405);
          $msg = ["isBuy"=>false,"msg"=>"Delevery Not Availabel!!"];
          echo json_encode($msg);
          return false;
          exit;
        }else {
          $deliverydata = $checres->fetch_assoc();
          $deliveryid = $deliverydata['id'];
          $qty= $_POST['qty'];
          $checkProduct = "SELECT * FROM products WHERE id='$productid' AND product_qnt>='$qty'";
          $response = $db->query($checkProduct);
          if ($response->num_rows>0) {
            $data= $response->fetch_assoc();
              $product_price = $data['product_price'];
                $amount = $product_price*$qty;
            $insertpurchesh = "INSERT INTO purchesh (userid,productid,payment_id,paid_amount,pay_mode,qty,delivery_id)
            VALUES('$userid','$productid','offline','$amount','cod','$qty','$deliveryid')";
            $insert_res = $db->query($insertpurchesh);
            if ($insert_res) {
              http_response_code(200);
              $msg = ["isBuy"=>true,"msg"=>"Buy success"];
              echo json_encode($msg);
            }else {
              http_response_code(501);
              $msg = ["isBuy"=>false,"msg"=>"Internal Server Error"];
              echo json_encode($msg);
            }
          }else {
            http_response_code(404);
            $msg = ["isBuy"=>false,"msg"=>"Product Not Found"];
            echo json_encode($msg);
          }
        }



  }else {
    http_response_code(401);
    $msg = ["isVerify"=>false,"msg"=>"Unauthorised User"];
    echo json_encode($msg);
  }
}
}catch (\Exception $e){
  http_response_code(401);
  $msg = ["isVerify"=>false,"msg"=>"Unauthorised User"];
  echo json_encode($msg);
}

 ?>
