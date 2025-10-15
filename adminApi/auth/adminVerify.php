<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require ("../../api/db.php");
$jwt = new JWT($key, 'HS256', 3600, 10);
$token =$_POST['token'];

try{
  $payload = $jwt->decode($token);
  // print_r($payload['data']->role);
  $role = $payload['data']->role;
  if ($role=='admin') {
    http_response_code(200);
    $res=["isVerify"=>true,"msg"=>"Success"];
    echo json_encode($res);
  }else {
    http_response_code(401);
    $res=["isVerify"=>false,"msg"=>"Unauthorized User"];
    echo json_encode($res);
  }

}catch(\Exception $e){
  http_response_code(401);
  $res=["isVerify"=>false,"msg"=>"Unauthorized User"];
  echo json_encode($res);
}

 ?>
