<?php
    require("../../api/db.php");
  $fname = $_POST['firstName'];
  $lname = $_POST['lastName'];
  $email = $_POST['email'];
  $mobile = $_POST['mobile'];
  $password = md5($_POST['password']);


  $otpchar = "12345678905896321457890";
  $otp = [];
  $len = strlen($otpchar)-1;
  for ($i=0; $i <6 ; $i++) {
    $num = rand(0,$len);
    $otp[] = $otpchar[$num];
  }
  $strotp = implode($otp);

  $checkuser = "SELECT * FROM registration WHERE email = '$email'";
    $checkuser =  $db->query($checkuser);
    if ($checkuser->num_rows>0) {
      http_response_code(409);
      $msg = ["isRegister"=>false,"msg"=>"User Already Registered"];

      echo json_encode($msg);
    }else {
      $insertDAta = "INSERT INTO registration (first_name,last_name,email,mobile,password,emailotp)
      VALUES('$fname','$lname','$email','$mobile','$password','$strotp')";
     $res=$db->query($insertDAta);
      if ($res) {
          $check = mail($email,"Registration","Thank You For Signup OTP is ".$strotp." Verify Account");
          if ($check) {
            http_response_code(200);
            $msg = ["isRegister"=>true,"msg"=>"Login success"];
            echo json_encode($msg);
          }else {
            http_response_code(500);
            $msg = ["isRegister"=>false,"msg"=>"Internal Error"];
              echo json_encode($msg);
          }



      }else {
          http_response_code(500);
        $msg = ["isRegister"=>false,"msg"=>"Internal Error"];

        echo json_encode($msg);
      }

      }




 ?>
