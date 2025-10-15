<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <title></title>
  <link rel="stylesheet" href="http://localhost/php/project/eCommarce/css/webpage-cs/index.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
  <link rel="stylesheet"  href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://code.jquery.com/jquery-3.7.1.js" integrity="sha256-eKhayi8LEQwp4NKxN+CfCh+3qOVUtJn3QNZ0TciWLP4=" crossorigin="anonymous"></script>
</head>
  <body>

    <div class="container-fluid px-0">
      <?php
        include("../asets/header.php");
      ?>
    </div>
    <div class="container">
        <div class="row">
          <div class="col-md-2">  </div>
          <div class="col-md-8 bg-white p-4 border privacy_details">
              <form class="login_form"  id="login_form">
                  <h4 class="text-center bg-warning p-3 rounded-3">Login Here</h4>
                <div class="mb-2">
                  <label for="email">Email</label>
                  <input type="text" class="form-control"  required name="email" id="login_email"/>
                </div>
                <div class="mb-2">
                  <label for="email">Password</label>
                  <input type="text"  class="form-control" required name="password" id="login_password"/>

                </div>
                <button type="submit"  class="btn btn-danger rounded-0" id="loginBtn">Login</button>
              </form>

              <form id="login_otp_verify" class="d-none">
                <h4 class="text-center bg-warning p-3 rounded-3">Verify Email</h4>
                <div class="mb-2">
                  <label for="login_otpinput">Enter OTP</label>
                  <input type="number"  class="form-control" required name="login_otpinput" id="login_otpinput"/>
                </div>
                <button type="submit"  class="btn btn-danger rounded-0" id="loginotpbtn">Verify</button>
              </form>
          </div>
          <div class="col-md-2">

          </div>
        </div>
    </div>

    <?php
    include("../asets/footer.php");
     ?>

    <!-- footer Code End -->
    <div class="toast  animate__animated animate__slideInRight" id="logintoastMessage" style="position:fixed;top:10px; right:10px;">
        <div class="toast-header text-white" id="logintoastHeader">
          <strong class="me-auto">Login Notification</strong>
          <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </div>
        <div class="toast-body">
          <p id="logintoast_message"></p>
        </div>
      </div>
    </div>


<script type="text/javascript" src="../asets/header.js"></script>
<script type="text/javascript" src="webpage-js/register.js"></script>

  </body>
</html>
