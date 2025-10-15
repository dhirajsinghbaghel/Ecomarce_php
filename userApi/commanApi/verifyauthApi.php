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
        http_response_code(200);
        $msg = ["isVerify"=>true,"msg"=>"Verification Complete","email"=>$emailId];
        echo json_encode($msg);
      }else {
        http_response_code(401);
        $msg = ["isVerify"=>false,"msg"=>"Unauthorised User"];
        echo json_encode($msg);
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
