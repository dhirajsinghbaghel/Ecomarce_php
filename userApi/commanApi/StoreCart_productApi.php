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
      $userdata = $res->fetch_assoc();
      $uid = $userdata['id'];
    $productname = $_POST['productname'];
    $productprice = $_POST['productprice'];
    $pic = $_POST['pic'];
    $brandname = $_POST['brandname'];
    $productid = $_POST['productid'];

    $checkproduct = "SELECT * FROM cart WHERE productid='$productid' AND userid='$uid'";
    $checresponse = $db->query($checkproduct);
    if ($checresponse->num_rows>0) {
      http_response_code(409);
      $msg = ["isInsert"=>false,"msg"=>"Product Already Added"];
      echo json_encode($msg);
    }else {
          $insertsqlCode = "INSERT INTO cart (userid,productid,productpic,productprice,productname,brandname)
          VALUES('$uid','$productid','$pic','$productprice','$productname','$brandname')";
          $insertres =   $db->query($insertsqlCode);
          if ($insertres) {
            http_response_code(200);
            $msg = ["isInsert"=>true,"msg"=>"success"];
            echo json_encode($msg);
          }else {
            http_response_code(501);
            $msg = ["isInsert"=>false,"msg"=>"Internal Server Error"];
            echo json_encode($msg);
          }
    }



}else {
  http_response_code(401);
  $msg = ["isVerify"=>false,"msg"=>"Unauthorised User"];
  echo json_encode($msg);
  }
}catch (\Exception $e){
  http_response_code(401);
  $msg = ["isVerify"=>false,"msg"=>"Unauthorised User"];
  echo json_encode($msg);
}


 ?>
