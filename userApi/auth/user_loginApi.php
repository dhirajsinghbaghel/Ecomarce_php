<?php

require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require("../../api/db.php");

$email = $_POST['email'];
$password = md5($_POST['password']);
 $checkuserquery = "SELECT * FROM registration WHERE email='$email'";
 $checkuserres = $db->query($checkuserquery);
if ($checkuserres->num_rows>0) {
  $checkuseepassword = "SELECT * FROM registration WHERE email='$email' AND password='$password'";
    $passwordres = $db->query($checkuseepassword);
  if ($passwordres->num_rows>0) {
    $checkActive =   "SELECT * FROM registration WHERE email='$email' AND password='$password' AND emailtopt_status= '1'";
    $activeres = $db->query($checkActive);
  if ($activeres->num_rows>0) {

    $data = ['role'=>'user','email'=>$email];
    $jwt = new JWT($userkey,'HS256',3600,10);
    $token = $jwt->encode([
      'data'=>$data
    ]);
    http_response_code(200);
    $msg = ["isLogin"=>true,"msg"=>"Login Success",'token'=>$token];
    echo json_encode($msg);
  }else {
     $alldata = "123456789021354689745610";
      $length = strlen($alldata)-1;
      $otp = [];
      for ($i=0; $i < 6 ; $i++) {
        $num = rand(0,$length);
        $otp[] = $alldata[$num];
      }
      $strotp = implode($otp);
       $updateQuery = "UPDATE registration SET emailotp = '$strotp'WHERE email = '$email' AND password = '$password'";

      $res=$db->query($updateQuery);
        if ($res) {
        $check =   mail($email,"Verification","Your account verification otp is ".$strotp);
        if ($check) {
          http_response_code(201);
          $msg = ["isRegister"=>True,"msg"=>"Verification Incomplete "];
            echo json_encode($msg);
        }else {
          http_response_code(500);
          $msg = ["isRegister"=>false,"msg"=>"Internal Error email notsend"];
            echo json_encode($msg);
        }

        }else {
          http_response_code(500);
          $msg = ["isRegister"=>false,"msg"=>"Internal Error not insert data"];
            echo json_encode($msg);
        }
  }

  }else {
    http_response_code(404);
    $msg = ["isLogin"=>false,"msg"=>"Login Failed ! password is wrong"];
    echo json_encode($msg);
  }
}else {
  http_response_code(404);
  $msg = ["isLogin"=>false,"msg"=>"Login Failed ! User Not Found"];
  echo json_encode($msg);
}



 ?>
