<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <title></title>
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
      <h3 class="px-3 py-2 py-0 m-0 bg-warning"> <a href="#" class="nav-link" id="productcategory_name"></a>  </h3>
      <div class="row">
        <div class="col-md-3 ">
          <div class=" border p-2">
            <h5 >Filter Products By  <span class="text-warning">Brands</span> </h5>
            <div class="bg-white border branddetails p-4" id="branddetails">

            </div>
            <h5 class="my-2">Filter Products By <span class="text-warning">Price</span> </h5>
            <div class="bg-white border  p-4">
              <p class="text-center">Enter Min To Max Price</p>
              <div class="input-group">
                <span class="input-group-text"> <i class="fa fa-rupee"></i> </span>
                <input type="number" class="form-control" id="minprice" placeholder="100"/>
                <h6 class="text-center p-3  border ">To</h6>
                <span class="input-group-text"> <i class="fa fa-rupee"></i> </span>
                <input type="number" class="form-control" id="maxprice" placeholder="1000"/>
              </div>
              <button class="btn btn-warning w-100 my-2" id="pricefilterbtn">Filter By Price</button>
            </div>
          </div>


        </div>
        <div class="col-md-9 px-4" >
          <div class="row bg-white border  p-4" id="productdetails"></div>
        </div>

      </div>

    </div>



    <!-- footercode Start -->
    <?php
    include("../asets/footer.php");
     ?>

    <!-- footer Code End -->


<script type="text/javascript" src="../asets/header.js"></script>
<script type="text/javascript" src="webpage-js/products.js"></script>
  </body>
</html>
