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
          $categoryid = $_POST['categoryid'];
            $brandName = $_POST['brand_name'];

            for ($i=0; $i <count($brandName) ; $i++) {
              if ($i==0) {
                $updateName = $brandName[$i];
                $sqlCode= "UPDATE brands SET category_id='$categoryid',brand_name='$updateName' WHERE id='$id'";
                $editquery = $db->query($sqlCode);
              }
              if ($i>0) {
                $newBrandname = $brandName[$i];
                $insertquery = "INSERT INTO brands (category_id,brand_name)
                VALUES('$categoryid','$newBrandname')";
                $editquery = $db->query($insertquery);
              }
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
