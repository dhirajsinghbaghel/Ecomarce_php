<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <title>PROFILE PAGE</title>
  <link rel="stylesheet" href="http://localhost/php/project/eCommarce/css/webpage-cs/index.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://code.jquery.com/jquery-3.7.1.js" integrity="sha256-eKhayi8LEQwp4NKxN+CfCh+3qOVUtJn3QNZ0TciWLP4=" crossorigin="anonymous"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
</head>
  <body>

    <div class="container-fluid px-0">
      <?php
        include("../asets/header.php");
      ?>
    </div>
    <div class="container my-4">
      <div class="row">
        <div class="col-md-2">

        </div>
        <div class="col-md-8 bg-white p-4 border " >
          <ul class="nav nav-tabs">
            <li class="nav-item"> <a href="#profile" class="nav-link active" data-bs-toggle="tab"> <i class="fa fa-home"></i> Personal Information</a> </li>
            <li class="nav-item"> <a href="#security" class="nav-link" data-bs-toggle="tab" >Security</a> </li>
          </ul>
          <div class="tab-content">
            <div class="tab-pane  active" id="profile">
              <h1>profile</h1>
            </div>
            <div class="tab-pane fade" id="security">
              <h1>security</h1>
            </div>
          </div>



        </div>
        <div class="col-md-2">

        </div>
      </div>

    </div>



    <!-- footercode Start -->
    <?php
    include("../asets/footer.php");
     ?>

    <!-- footer Code End -->


<script type="text/javascript" src="../asets/header.js"></script>
<script type="text/javascript" src="webpage-js/profile.js"></script>
  </body>
</html>
