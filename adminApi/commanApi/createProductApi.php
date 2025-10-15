<?php
require("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require ("../../api/db.php");
$jwt = new JWT($key,"HS256",3600,10);
$token = $_POST['token'];
try {
  $payload = $jwt->decode($token);
  $role = $payload['data']->role;
  if ($role=="admin") {
    $brandId = $_POST['brandId'];
    $p_name = $_POST['product_name'];
    $p_desc = $_POST['product_desc'];
    $p_price = $_POST['product_price'];
    $p_qtn = $_POST['product_qnt'];

    $getCateroy = "SELECT * FROM `brands` LEFT JOIN categories
     ON categories.id=brands.category_id WHERE brands.id='$brandId'";
     $getcategoryRes = $db->query($getCateroy);
      $categ_data = $getcategoryRes->fetch_assoc();
      $cate_name =  $categ_data['category_name'];
      $brand_name = $categ_data['brand_name'];
        $folderName = "../../stocks/".$cate_name."/".$brand_name."/".$p_name;
        // mkdir($folderName);
        $checkdir = is_dir($folderName) ? true:mkdir($folderName);

        $allpics = [
          $_FILES['front_pic'],$_FILES['back_pic'],
          $_FILES['left_pic'],$_FILES['right_pic'],
          $_FILES['top_pic'],$_FILES['bottom_pic'],
        ];

        $columnName = ['front_pic','back_pic','left_pic','right_pic','top_pic','bottom_pic'];
        $allPicsLength = count($allpics);

        $sqlcode = "INSERT INTO products(brand_id,product_name,product_desc,product_price,product_qnt)
        VALUES('$brandId','$p_name','$p_desc','$p_price','$p_qtn')";
        $res = $db->query($sqlcode);
        if ($res) {
          if ($checkdir) {
            $inserId = $db->insert_id;
            // print_r($inserId);
            for ($i=0; $i < $allPicsLength; $i++) {
              $picArray = $allpics[$i];
              $picName = $picArray['name'];
              $picLocation = $picArray['tmp_name'];
              move_uploaded_file($picLocation,$folderName."/".$picName);
              $completePath = $folderName."/".$picName;
              $updateImageQuery = "UPDATE products SET $columnName[$i] ='$completePath' WHERE id='$inserId' ";
              $db->query($updateImageQuery);
            }
          http_response_code(200);
          $msg = ["isCreated"=>true,"msg"=>"Product Created"];
          echo json_encode($msg);
        }
      }else {
          http_response_code(501);
          $msg = ["isCreated"=>false,"msg"=>"Internal Server Error "];
          echo json_encode($msg);
        }
  }else {
    http_response_code(401);
    $msg = ["isCreated"=>false,"msg"=>"Unautorised User"];
    echo json_encode($msg);
  }

} catch (\Exception $e) {
  http_response_code(401);
  $msg = ["isCreated"=>false,"msg"=>"Unautorised User"];
  echo json_encode($msg);
}





 ?>
