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
   $brand_name=  $_POST['brand_name'];
    $brand_logo=  $_FILES['brand_logo'];
     $domain_name=  $_POST['domain_name'];
      $domain_email=  $_POST['domain_email'];
       $facebook_url=  $_POST['facebook_url'];
        $twitter_url=  $_POST['twitter_url'];
         $terms=  addslashes($_POST['terms']);
          $privacy=  addslashes($_POST['privacy']);
          $cookies=  addslashes($_POST['cookies']);
          $about_us=  addslashes($_POST['about_us']);
          $tmpLoc = $brand_logo['tmp_name'];
          $binary="";
            if ($tmpLoc=="") {
              $binary="";
            }else {
              $binary = addslashes(file_get_contents($tmpLoc));
            }

          $checkdataQuery = "SELECT * FROM branding";
          $checkdataRes = $db->query($checkdataQuery);
          if ($checkdataRes->num_rows==0) {
            $INSERTsQL = "INSERT INTO branding (brand_name,brand_logo,domain_name,domain_email
            ,facebook_url,twitter_url,terms,privacy,cookies,about_us)
            VALUES('$brand_name','$binary','$domain_name','$domain_email'
            ,'$facebook_url','$twitter_url','$terms','$privacy','$cookies','$about_us')";
            $insertRES =  $db->query($INSERTsQL);
            if ($insertRES) {
              http_response_code(200);
              $res=[ "isCreated" =>true, "msg"=>"Successs"];
              echo json_encode($res);
            }else {
              http_response_code(501);
              $res=["isCreted" =>false,"msg"=>"Internal Server Error "];
              echo json_encode($res);
            }


        }else {
            // update code start
              if ($binary=="") {
                $updateData = "UPDATE branding SET brand_name='$brand_name',domain_name='$domain_name',domain_email='$domain_email',facebook_url='$facebook_url',twitter_url='$twitter_url',
                terms='$terms',privacy='$privacy',cookies='$cookies',about_us='$about_us'";
                $res = $db->query($updateData);
                if ($res) {
                  http_response_code(200);
                  $res=[ "isUpdate" =>true,"msg"=>" Update Successs"];
                  echo json_encode($res);
                }else {
                  http_response_code(501);
                  $res=["isUpdate" =>false,"msg"=>"Update Failed !Internal Server Error "];
                  echo json_encode($res);
                }
              }else {
                $updateData = "UPDATE branding SET brand_name='$brand_name',brand_logo='$binary',domain_name='$domain_name',domain_email='$domain_email',facebook_url='$facebook_url',twitter_url='$twitter_url',
                terms='$terms',privacy='$privacy',cookies='$cookies',about_us='$about_us'";
                $res = $db->query($updateData);
                if ($res) {
                  http_response_code(200);
                  $res=[ "isUpdate" =>true,"msg"=>" Update Successs"];
                  echo json_encode($res);
                }else {
                  http_response_code(501);
                  $res=["isUpdate" =>false,"msg"=>"Update Failed !Internal Server Error "];
                  echo json_encode($res);
              }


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
