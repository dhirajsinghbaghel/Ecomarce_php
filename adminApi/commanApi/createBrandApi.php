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
    $alldata= json_decode($_POST['brands']);
    $test= [];
    $cate_id = $_POST['cate_id'];
    $getCategory = "SELECT * FROM categories WHERE id='$cate_id'";
    $cateRes = $db->query($getCategory);
    $foldercategory_name ="";
    while ($cateData =$cateRes->fetch_assoc() ) {
      $foldercategory_name = $cateData['category_name'];
    }


    for ($i=0; $i <count($alldata) ; $i++) {
      $brands= $alldata[$i];
      $sql_code = "INSERT INTO brands(category_id,brand_name) VALUES('$cate_id','$brands')";
      $res = $db->query($sql_code);
      mkdir("../../stocks/".$foldercategory_name."/".$brands);
      if (!$res) {
        array_push($test,$brands);
      }

    }
    if (count($test)>0) {
      http_response_code(501);
      $res = ["msg"=>"internal error"];
      echo json_encode($res);
    }else {
      http_response_code(200);
      $res = ["msg"=>"Brands created"];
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
