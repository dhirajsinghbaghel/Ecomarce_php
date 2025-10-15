<?php
  require ("../../vendor/autoload.php");
  use Ahc\Jwt\JWT;
  require ("../../api/db.php");
  $jwt = new JWT($key,'HS256',3600,10);
    $token = $_GET['token'];
    $keyword = $_GET['keyword'];

try {
  $payload = $jwt->decode($token);
  if ($payload['data']->role=="admin") {
    // print_r($_GET);

    $sqlQuery = "SELECT brands.*,categories.category_name  FROM brands LEFT JOIN categories ON brands.category_id=categories.id WHERE brands.brand_name LIKE '%$keyword%'";
    $res = $db->query($sqlQuery);
    if ($res->num_rows>0) {
      $alldata = [];
      while($data = $res->fetch_assoc()){
        array_push($alldata,$data);
      }
      if (count($alldata)>0) {
        http_response_code(200);
        $msg = ["isDataSearch"=>true,"msg"=>"Data Found","data"=>$alldata];
        echo json_encode($msg);
      }else {
        http_response_code(404);
        $msg = ["isDataSearch"=>false,"msg"=>"No Data Found !!"];
        echo json_encode($msg);
      }
    }else {
      http_response_code(404);
      $msg = ["isDataSearch"=>false,"msg"=>"No Data Found !!"];
      echo json_encode($msg);
    }




  }else {
    http_response_code(401);
    $msg = ["isDataSearch"=>false,"msg"=>"Unauthorized User"];
    echo json_encode($msg);
  }
}catch (\Exception $e) {
  http_response_code(401);
  $msg = ["isDataSearch"=>false,"msg"=>"Unauthorized User"];
  echo json_encode($msg);
}









 ?>
