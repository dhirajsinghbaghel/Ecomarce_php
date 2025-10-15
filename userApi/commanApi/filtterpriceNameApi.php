<?php

require("../../api/db.php");
$minprice = $_POST['min'];
$maxprice = $_POST['max'];
$catId = $_POST['catId'];

$sqlcode = "SELECT * FROM products LEFT JOIN brands ON brands.id= products.brand_id WHERE  product_price BETWEEN $minprice AND $maxprice" ;
$res = $db->query($sqlcode);
if ($res->num_rows>0) {
  $alldata = [];
  while($data = $res->fetch_assoc()){
    array_push($alldata,$data);
  };

  http_response_code(200);
  $msg = ["isFound"=>True,"data"=>$alldata ];
  echo json_encode($msg);
}else {
  http_response_code(404);
  $msg = ["isFound"=>false,"msg"=>"data Not found"];
  echo json_encode($msg);
}

 ?>
