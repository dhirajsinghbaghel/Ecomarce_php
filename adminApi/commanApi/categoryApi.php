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
    $alldata= json_decode($_POST['category']);
    $test= [];
    for ($i=0; $i <count($alldata) ; $i++) {
      $cname= $alldata[$i];
      mkdir("../../stocks/".$cname);
      $sql_code = "INSERT INTO categories(category_name) VALUES('$cname')";
      $res = $db->query($sql_code);
      if (!$res) {
        array_push($test,$cname);
      }

    }
    if (count($test)>0) {
      http_response_code(501);
      $res = ["msg"=>"internal error"];
      echo json_encode($res);
    }else {
      http_response_code(200);
      $res = ["msg"=>"Category created"];
      echo json_encode($res);
    }


  }else {
    http_response_code(401);
    $res=["msg"=>"Unauthorized User"];
    echo json_encode($res);
  }

}catch(\Exception $e){
  http_response_code(401);
  $res=["msg"=>"Unauthorized User"];
  echo json_encode($res);
}

 ?>
