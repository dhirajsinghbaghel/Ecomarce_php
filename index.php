<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <title></title>
  <link rel="stylesheet" href="css/webpage-cs/index.css">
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
        include("asets/header.php");
      ?>
    </div>
    <div class="container-fluid p-0 mt-3" id="homeCarouselBox">

      <div  id="homeCarousel"class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators" id="carouselIndicaterBox">


        </div>
        <div class="carousel-inner">
          <div   id="carosoulBox" style="width:100%;height:100%;">


          </div>
        </div>
      </div>
    </div>

    <!-- trending showcase start -->

      <div class="row container mt-3 " style="margin:auto;">
        <div class="col-md-4">
          <div class="mb-2 p-2" style="background:gray;width:100%;height:320px;position:relative;box-sizing:border-box;">
            <img style="width:95%;height:300px;position:absolute;" class="top-left"/>
            <h3 class="top_left_text" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;color:white;"></h3>
          </div>

          <div class="mb-2 p-2" style="background:gray;width:100%;height:320px;position:relative;box-sizing:border-box;">
            <img style="width:95%;height:300px;position:absolute;" class="bottom-left"/>
            <h3 class="bottom_left_text" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;color:white;"></h3>
          </div>

        </div>

        <div class="col-md-4">
          <div class="mb-2 p-2" style="background:gray;width:100%;height:640px;position:relative;box-sizing:border-box;">
            <img style="width:95%;height:620px;position:absolute;" class="center"/>
            <h3 class="center_text" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;color:white;"></h3>
          </div>



        </div>

        <div class="col-md-4">
          <div class="mb-2 p-2" style="background:gray;width:100%;height:320px;position:relative;box-sizing:border-box;">
            <img style="width:95%;height:300px;position:absolute;" class="top-right"/>
            <h3 class="top_right_text" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;color:white;"></h3>
          </div>

          <div class="mb-2 p-2" style="background:gray;width:100%;height:320px;position:relative;box-sizing:border-box;">
            <img style="width:95%;height:300px;position:absolute;" class="right_bottom"/>
            <h3 class="right_bottom_text" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;color:white;"></h3>
          </div>

        </div>
      </div>
    <!-- trending showcase start -->



    <!-- products page Design  -->
    <div class="container mt-2" style="margin:auto;">
        <div class="row" id="show_products">

        </div>
    </div>

<!-- products page Design  -->

    <!-- footercode Start -->
    <?php
    include("asets/footer.php");
     ?>

    <!-- footer Code End -->


<script type="text/javascript" src="asets/header.js"></script>
<script type="text/javascript" src="js/webpage-js/index.js"></script>
  </body>
</html>
