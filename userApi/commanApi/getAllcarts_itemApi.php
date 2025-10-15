<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require("../../api/db.php");
$jwt = new JWT($userkey,'HS256',3600,10);
$token = $_GET['token'];
try{
  $payload = $jwt->decode($token);
  // print_r($payload);
  if ($payload['data']->role=="user") {

    $emailId = $payload['data']->email;
    $sqlcode = "SELECT * FROM registration WHERE email='$emailId'";
      $res = $db->query($sqlcode);
      $userdata = $res->fetch_assoc();
      $uid = $userdata['id'];

      $alldata = [];
      $checkcart = "SELECT * FROM cart WHERE userid='$uid'";
      $response = $db->query($checkcart);
      if ($response->num_rows>0) {
        while ( $cartdata = $response->fetch_assoc()) {
          array_push($alldata,$cartdata);
        }

          if (count($alldata)>0) {
            http_response_code(200);
            $msg = ["isFound"=>true,"data"=>$alldata];
            echo json_encode($msg);
          }else {
            http_response_code(404);
            $msg = ["isFound"=>false,"msg"=>"data not found"];
            echo json_encode($msg);
          }


      }else {
        http_response_code(404);
        $msg = ["isFound"=>false,"msg"=>"Data Not Found"];
        echo json_encode($msg);

      }
  }else {
    http_response_code(401);
    $msg = ["isVerify"=>false,"msg"=>"Unauthorised User "];
    echo json_encode($msg);
  }
}catch (\Exception $e){
  http_response_code(401);
  $msg = ["isVerify"=>false,"msg"=>"Unauthorised User b"];
  echo json_encode($msg);
}

 ?>
