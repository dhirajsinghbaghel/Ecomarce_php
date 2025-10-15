<?php

require("../../api/db.php");
$id = $_GET['cat_id'];

$sqlcode = "SELECT * FROM categories WHERE id= '$id'";
$res = $db->query($sqlcode);
if ($res->num_rows>0) {
  $data = $res->fetch_assoc();

  http_response_code(200);
  $msg = ["isFound"=>True,"data"=>$data ];
  echo json_encode($msg);
}else {
  http_response_code(404);
  $msg = ["isFound"=>false,"msg"=>"data Not found"];
  echo json_encode($msg);
}

 ?>
