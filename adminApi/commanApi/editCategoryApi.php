<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require ("../../api/db.php");
$jwt = new JWT($key, 'HS256', 3600, 10);

  $token = $_POST['token'];

try {
  $payload = $jwt->decode($token);
  if ($payload['data']->role=="admin") {
        $id = $_POST['id'];
          $name = $_POST['name'];
        $sqlCode= "UPDATE categories SET category_name='$name' WHERE id='$id'";
        $editquery = $db->query($sqlCode);
        if ($editquery) {
          http_response_code(200);
          $msg = ["isUpdate"=>true,"msg"=>"Update Success"];
          echo json_encode($msg);
        }else {
          http_response_code(501);
          $msg = ["isUpdate"=>false,"msg"=>"Internal Server Error"];
          echo json_encode($msg);
        }

    }else {
      http_response_code(401);
      $msg = ["isUpdate"=>false,"msg"=>"Unauthorized User"];
      echo json_encode($msg);
    }
  } catch (\Exception $e) {
  http_response_code(401);
  $res=["isUpdate"=>false,"msg"=>"Unauthorized User"];
  echo json_encode($res);
}

 ?>
