<?php

require ("../../api/db.php");

    $sqlCode = "SELECT * FROM branding";
    $res = $db->query($sqlCode);
    if ($res->num_rows>0) {
      $alldata = [];
      while ($data= $res->fetch_assoc()) {
        $data['brand_logo']= base64_encode($data['brand_logo']);
        array_push($alldata,$data);
      };

      http_response_code(200);
      $msg = ["isdataFound"=>true,"data"=>$alldata];
      echo json_encode($msg);
    }else {
      http_response_code(404);
      $msg = ["isdataFound"=>false,"msg"=>"Data Not Found !!"];
      echo json_encode($msg);
    }



 ?>
