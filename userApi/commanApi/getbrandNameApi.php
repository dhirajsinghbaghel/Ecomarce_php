<?php

require("../../api/db.php");
$id = $_GET['cat_id'];

$sqlcode = "SELECT * FROM brands WHERE category_id= '$id'";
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
