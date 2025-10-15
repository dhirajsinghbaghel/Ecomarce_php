<?php
  
  require ("../../api/db.php");

      $sqlCode = "SELECT * FROM showcase_header";

      $res = $db->query($sqlCode);
        $alldata = [];
        while ($shocasedata = $res->fetch_assoc()) {
          $shocasedata['image'] = base64_encode($shocasedata['image']);
          array_push($alldata,$shocasedata);
        };
        if (count($alldata)>0) {
          http_response_code(200);
          $msg = ["isdataFound"=>true,"data"=>$alldata];
          echo json_encode($msg);
        }else {
          http_response_code(404);
          $msg = ["isdataFound"=>false,"msg"=>"Data Not Found !!"];
          echo json_encode($msg);
        }




 ?>
