<?php
require ("../../api/db.php");
$alldata = [];
$getCode = "SELECT products.*,brands.brand_name FROM products LEFT JOIN brands ON products.brand_id=brands.id LIMIT 12";
 $res = $db->query($getCode);
 while ($data = $res->fetch_assoc()) {
   array_push($alldata,$data);
 }

 if (count($alldata)>0) {
   http_response_code(200);
   $msg = array("isFound" =>true ,"data"=>$alldata );
   echo json_encode($msg);
 }else {
   http_response_code(404);
   $msg = array("isFound"=>false ,"data"=>"No Data Found" );
   echo json_encode($msg);
 }


 ?>
