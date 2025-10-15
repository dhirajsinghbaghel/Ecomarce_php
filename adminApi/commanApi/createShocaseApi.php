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

$title = addslashes($_POST['title']);
$subtitle = addslashes($_POST['subtitle']);
$image = $_FILES['image'];
$imageBinary = addslashes(file_get_contents($image['tmp_name']));
$cssData = json_decode($_POST['cssData']);
$titleColor = $cssData->titleColor;
$subtitleColor= $cssData->subtitleColor;
$titleFontsize = $cssData->titleFontsize;
$subtitleFontsize = $cssData->subtitleFontsize;
$button = addslashes($cssData->button);
$v_align = $cssData->v_align;
$h_align = $cssData->h_align;

 $checkData = "SELECT COUNT(id) AS result FROM showcase_header ";
 $checkDataResponse = $db->query($checkData);
  $checkDataResponse  =  $checkDataResponse->fetch_assoc();
  if ($checkDataResponse['result']<3) {
    $insertData = "INSERT INTO showcase_header (tittle,subtitel,image,button,title_color,subtitle_color,titile_fontsize,subtitle_fontsize,v_align,h_align)
    VALUES('$title','$subtitle','$imageBinary','$button','$titleColor','$subtitleColor','$titleFontsize','$subtitleFontsize','$v_align','$h_align')";


    $res = $db->query($insertData);
    if ($res) {
      http_response_code(200);
      $res = ["isCreated"=>true, "msg"=>"Showcase created"];
      echo json_encode($res);
    }else {
      http_response_code(501);
      $res = ["isCreated"=>false, "msg"=>"Showcase created Failed .try after some time"];
      echo json_encode($res);
    }
  }else {
    http_response_code(409);
    $res = ["isCreated"=>false, "msg"=>"Oops! Only 3 Showcase Will Be Create "];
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
