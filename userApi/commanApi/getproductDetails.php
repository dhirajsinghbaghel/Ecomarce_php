<?php
require ("../../api/db.php");
$id = $_GET['cat_id'];
$alldata = [];
$getCode = "SELECT *,products.id as product_id FROM brands LEFT JOIN products ON products.brand_id=brands.id  WHERE brands.category_id='$id'";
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
