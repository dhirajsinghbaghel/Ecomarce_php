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
        $sqlCode= "DELETE FROM categories WHERE id='$id'";
        $deletequery = $db->query($sqlCode);
        if ($deletequery) {
          http_response_code(200);
          $msg = ["isdelete"=>true,"msg"=>"Delete Success"];
          echo json_encode($msg);
        }else {
          http_response_code(501);
          $msg = ["isdelete"=>false,"msg"=>"Internal Server Error"];
          echo json_encode($msg);
        }

    }else {
      http_response_code(401);
      $msg = ["isdelete"=>false,"msg"=>"Unauthorized User"];
      echo json_encode($msg);
    }
  } catch (\Exception $e) {
  http_response_code(401);
  $res=["isdelete"=>false,"msg"=>"Unauthorized User"];
  echo json_encode($res);
}

 ?>
