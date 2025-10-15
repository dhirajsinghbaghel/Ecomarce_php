<?php
require ("../../vendor/autoload.php");
use Ahc\Jwt\JWT;
require ("../../api/db.php");
$jwt = new JWT($key, 'HS256', 3600, 10);
$token = $_POST['token'];
try{
  $payload = $jwt->decode($token);
  // print_r($payload['data']->role);
  $role = $payload['data']->role;
  if ($role=='admin') {

    $countryName =$_POST['countryName'];
      $stateName =$_POST['stateName'];
      $cityName =$_POST['cityName'];
      $pincode =$_POST['pincode'];
      $days =$_POST['days'];

      $checkarea = "SELECT * FROM delivery_area WHERE pincode='$pincode'";
      $checkres = $db->query($checkarea);
      if ($checkres->num_rows>0) {
        http_response_code(501);
        $res=["msg"=>"Delevery Area Already Created"];
        echo json_encode($res);
      }else {
        $sql_code = "INSERT INTO delivery_area(country,state,city,pincode,days) VALUES('$countryName','$stateName','$cityName','$pincode','$days')";
        $res = $db->query($sql_code);

        if ($res) {
          http_response_code(200);
          $res=["msg"=>"Delevery Area Created"];
          echo json_encode($res);
        }else {
          http_response_code(501);
          $res=["msg"=>"Internal Server Error"];
          echo json_encode($res);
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
