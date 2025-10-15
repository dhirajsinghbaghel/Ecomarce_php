<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require ("../../api/db.php");
$jwt = new JWT($key, 'HS256', 3600, 10);

  $token = $_GET['token'];


try {
  $payload = $jwt->decode($token);
  $stateid = $_GET['stateid'];
  if ($payload['data']->role=="admin") {
    $sqlCode = "SELECT * FROM cities WHERE state_id ='$stateid'";
    $res = $db->query($sqlCode);
    if ($res->num_rows>0) {
      $alldata = [];
      while ($data= $res->fetch_assoc()) {
        array_push($alldata,$data);
      };

      $countSqlcod = "SELECT *,count(id) as countId  FROM categories";
      $countRes = $db->query($countSqlcod);
       $res = $countRes->fetch_assoc();
       $count = $res['countId'];

      http_response_code(200);
      $msg = ["isdataFound"=>true,"msg"=>"Data Found !!","data"=>$alldata];
      echo json_encode($msg);
    }else {
      http_response_code(404);
      $msg = ["isdataFound"=>false,"msg"=>"Data Not Found !!"];
      echo json_encode($msg);
    }
  }else {
    http_response_code(401);
    $res=["msg"=>"Unauthorized User"];
    echo json_encode($res);
  }
} catch (\Exception $e) {
  http_response_code(401);
  $res=["msg"=>"Unauthorized User"];
  echo json_encode($res);
}

 ?>
