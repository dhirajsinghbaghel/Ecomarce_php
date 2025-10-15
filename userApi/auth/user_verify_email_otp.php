<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require("../../api/db.php");
  $email = $_POST['email'];
  $otp = $_POST['otp'];

 $query = "SELECT * FROM registration WHERE email='$email' AND emailotp='$otp'";
  $res =   $db->query($query);
if ($res->num_rows>0) {
    $updateQuery = "UPDATE registration SET emailtopt_status = 1 WHERE email='$email' AND emailotp='$otp' ";
  $update_res =   $db->query($updateQuery);

    if ($update_res) {
      $data = ['role'=>'user','email'=>$email];
      $jwt = new JWT($userkey,'HS256',3600,10);
      $token = $jwt->encode([
        'data'=>$data
      ]);
      http_response_code(200);
      $msg = ["isVerify"=>true,"msg"=>"Verification Complete",'token'=>$token];
      echo json_encode($msg);
    }else {
      http_response_code(500);
      $msg = ["isVerify"=>false,"msg"=>"Internal Error"];
        echo json_encode($msg);
    }

}else {
  http_response_code(400);
  $msg = ["isVerify"=>false,"msg"=>"Verification Failed Wrong OTP"];
      echo json_encode($msg);
}


 ?>
