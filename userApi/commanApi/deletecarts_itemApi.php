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

      $id = $_POST['id'];
      $checkcart = "DELETE  FROM cart WHERE userid='$uid' AND id='$id'";
      $response = $db->query($checkcart);
      if ($response) {
            http_response_code(200);
          $msg = ["isDelete"=>true,"msg"=>"Delete Success"];
            echo json_encode($msg);
      }else {
        http_response_code(501);
        $msg = ["isDelete"=>false,"msg"=>"Internal Server Error"];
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
