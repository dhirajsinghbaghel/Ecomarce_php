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

      $alldata = [];
      $checkcart = "SELECT * FROM cart WHERE userid='$uid'";
      $response = $db->query($checkcart);

        $productid = $_POST['productid'];
        $product_sql = "SELECT products.* FROM products LEFT JOIN brands ON brands.id=products.brand_id
         LEFT JOIN categories ON categories.id=brands.category_id WHERE products.id='$productid'";
         $prductres = $db->query($product_sql);
         if ($prductres) {
           $data = $prductres->fetch_assoc();
           http_response_code(200);
           $msg = ["isVerify"=>true,"data"=>$data];
           echo json_encode($msg);
         }else {
           http_response_code(501);
           $msg = ["isVerify"=>false,"msg"=>"Internale Server Error "];
           echo json_encode($msg);
         }




  }else {
    http_response_code(401);
    $msg = ["isVerify"=>false,"msg"=>"Unauthorised User "];
    echo json_encode($msg);
  }
}catch (\Exception $e){
  http_response_code(401);
  $msg = ["isVerify"=>false,"msg"=>"Unauthorised User b"];
  echo json_encode($msg);
}

 ?>
