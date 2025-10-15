<?php
require ("../vendor/autoload.php");
use Ahc\Jwt\JWT;
require("../api/db.php");
$jwt = new JWT($userkey,'HS256',3600,10);
$token = $_GET['token'];
$productid = $_GET['productid'];
$mode = $_GET['mode'];
$qty = $_GET['qty'];
try{
  $payload = $jwt->decode($token);
  // print_r($payload);
  if ($payload['data']->role=="user") {
    $emailId = $payload['data']->email;
    $sqlcode = "SELECT * FROM registration WHERE email='$emailId'";
      $res = $db->query($sqlcode);
      if ($res->num_rows>0) {
        header("Location:http://localhost/php/project/eCommarce/payment/index.php?token=".$token."&&productid=".$productid."&&mode=".$mode."&&qty=".$qty);
      }else {
        http_response_code(401);
        $msg = ["isVerify"=>false,"msg"=>"Unauthorised User c"];
        echo json_encode($msg);
      }
  }else {
    http_response_code(401);
    $msg = ["isVerify"=>false,"msg"=>"Unauthorised User b"];
    echo json_encode($msg);
  }
}catch (\Exception $e){
  http_response_code(401);
  $msg = ["isVerify"=>false,"msg"=>"Unauthorised User a"];
  echo json_encode($msg);
}

 ?>
