<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require ("../../api/db.php");
$jwt = new JWT($key, 'HS256', 3600, 10);
$token = $_POST['token'];
try{
  $payload = $jwt->decode($token);
  $role = $payload['data']->role;
  if ($role=='admin') {

    $img = $_FILES['pic'];
    $tmp = $img['tmp_name'];
    $diracton = $_POST['direction'];
    $label = $_POST['label'];
    $binary = addslashes(file_get_contents($tmp));
    $checkDirection = "SELECT * FROM trendingshowcase WHERE direction='$diracton'";
    $res = $db->query($checkDirection);
    if ($res->num_rows>0) {
      $updateQuery = "UPDATE trendingshowcase SET label='$label',img='$binary' WHERE direction='$diracton'";
      $updateres = $db->query($updateQuery);
      if ($updateres) {
        http_response_code(200);
        $msg = ["isCreated"=>true,"msg"=>"tranding product created"];
        echo json_encode($msg);
      }else {
        http_response_code(501);
        $msg = ["isCreated"=>false,"msg"=>"tranding product Internal Server Error"];
        echo json_encode($msg);
      }
    }else {
      $insertQuery  = "INSERT INTO trendingshowcase(label,direction,img)
       VALUES('$label','$diracton','$binary')";
      $insertres = $db->query($insertQuery);
      if ($insertres) {
        http_response_code(200);
        $msg = ["isCreated"=>true,"msg"=>"tranding product created "];
        echo json_encode($msg);
      }else {
        http_response_code(501);
        $msg = ["isCreated"=>false,"msg"=>" insert tranding product Internal Server Error"];
        echo json_encode($msg);
      }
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
