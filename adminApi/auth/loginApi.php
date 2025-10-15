<?php

  require ("../../vendor/autoload.php");
  use Ahc\Jwt\JWT;
  require ("../../api/db.php");//database


  $email = $_POST['email'];
  $password = md5($_POST['password']);


  $checkUser = "SELECT * FROM users WHERE email= '$email' AND role='admin'";
  $res = $db->query($checkUser);
  if ($res->num_rows>0) {
    $checkPass = "SELECT * FROM users WHERE email='$email' AND password='$password' AND role='admin'";
    $checkpass_res = $db->query($checkPass);
    if ($checkpass_res->num_rows>0) {
      $data = ['role'=>'admin','email'=>$email];

      // web token code
      $jwt = new JWT($key, 'HS256', 3600, 10);

      $token = $jwt->encode([
        'data'=>$data,
      ]);

      $res = ['isLogin'=>true,'message'=>'Login Success','token'=>$token];
      http_response_code(200);
      echo json_encode($res);

      // try{
      //   $payload = $jwt->decode($token);
      //   echo "Success";
      // }catch(\Exception $e){
      //   echo "failed";
      // }

    }else {
      http_response_code(401);
      $res = ['isLogin'=>false,'message'=>'Unauthorized User'];
      echo json_encode($res);
    }
  }else {
    http_response_code(401);
    $res= ['isLogin'=>false,'message'=>'Unauthorized User'];
    echo json_encode($res);
  }


 ?>
