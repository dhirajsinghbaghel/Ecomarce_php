<?php
require("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require("../../api/db.php");
$jwt = new JWT($key,"HS256",3600,10);
$token = $_GET['token'];
try {
  $payload = $jwt->decode($token);
  $role = $payload['data']->role;
  if($role=="admin") {
    $sqlCode = "SELECT brands.*,categories.category_name FROM `brands`
     LEFT JOIN categories ON brands.category_id = categories.id ";
     $res = $db->query($sqlCode);
     $alldata = [];
     while ($data = $res->fetch_assoc()) {
       array_push($alldata,$data);
     }

     http_response_code(200);
     $msg = ["isFind"=>true,"data"=>$alldata];
     echo json_encode($msg);
  }else {
    http_response_code(401);
    $msg = ["isFind"=>false,"msg"=>"User Unauthorized"];
    echo json_encode($msg);
  }
} catch (\Exception $e) {
  http_response_code(401);
  $msg = ["isFind"=>false,"msg"=>"User Unauthorized"];
  echo json_encode($msg);
}



 ?>
