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
      <div class="row">
        <div class="col-md-6 bg-white p-4 border">
          <div class="row">
            <div class="col-md-3">
              <div class="border border-dark mb-2 showcase_front_pic tmp_pic" style="width:90%;height:100px;"></div>
              <div class="border border-dark mb-2 showcase_left_pic tmp_pic" style="width:90%;height:100px;"></div>
              <div class="border border-dark mb-2 showcase_right_pic tmp_pic" style="width:90%;height:100px;"></div>


            </div>
            <div class="col-md-9">
              <div class="w-100 h-100 border border-dark imagebg">

              </div>
              <div class="row">
                <div class="col-md-12 d-flex  justify-content-between mt-3">
                  <div class="border border-dark mr-2 showcase_back_pic tmp_pic" style="width:30%;height:100px;"></div>
                  <div class="border border-dark mr-2 showcase_top_pic tmp_pic" style="width:30%;height:100px;"></div>
                  <div class="border border-dark mr-2 showcase_bottom_pic tmp_pic" style="width:30%;height:100px;"></div>
                </div>
              </div>
            </div>


          </div>

        </div>
        <div class="col-md-6 bg-white p-4 border">
          <div class="d-flex ">
            <div class="border border-dark p-2" style="background:#ccc;height:220px;">
              <img class="w-100" id="productpic" alt="product_img" style="height:200px;"/>
            </div>
            <div class="w-50">
              <h2 id="product_name" class="text-center"></h2>
                <p class="text-center text-uppercase p-0 m-0" id="brand_name"></p>
                <p class="text-center text-uppercase p-0 m-0" id="product_price"></p>




            </div>


          </div>
          <h5 class="p-2 bg-warning text-center">Product Description</h5>
          <div class="px-2" id="product_desc"></div>
          <div class="border p-2 rounded-2 mt-3 shadow-sm bg-white">
            <label> Select Quantity</label>
            <input type="number"  value="1" class="form-control  " id="product_Quantity"/>
            <p class="p-0 m-0" id="product_availblility"></p>
          </div>
          <div class="border p-2 rounded-2 mt-3 shadow-sm bg-white">
            <label for=""> Select Payment Method</label><br/>
            <input type="radio" name="payment" class="buyMethod" value="cod"> Cash On Delhivery
             <input type="radio" name="payment" class="buyMethod" value="online"> Online
          </div>
          <div class="border p-2 rounded-2 mt-3 shadow-sm bg-white">
            <label for=""> Check Delivery </label><br/>
            <div class="d-flex">
              <input type="number" class="form-control w-75 h-75"placeholder="Enter Area Pincode " id="pincodeinput"/>
              <button type="button" class="btn btn-warning p-1 " id="checkdeleveybtn">Check Delivery</button>
            </div>
            <p> <span id="deliverymssage"></span> </p>


          </div>

          <button type="button" class="btn btn-primary p-2 mt-3 rounded-0" id="buyBtn"> <i class="fa fa-shopping-bag "></i> Buy Now </button>
        </div>
      </div>

    </div>





    <!-- footercode Start -->
    <?php
    include("../asets/footer.php");
     ?>

    <!-- footer Code End -->

<!-- modal coding start -->
<!-- Button trigger modal -->


<!-- Modal -->
<div class="modal show" id="buymassagemodal" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-labelledby="staticBackdropLabel" aria-hidden="true">
<div class="modal-dialog">
  <div class="modal-content">
    <div class="modal-header">
      <h1 class="modal-title fs-5" id="staticBackdropLabel">Message</h1>
      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
    </div>
    <div class="modal-body text-center">
      <div class="d-none" id="successmessage">
        <img src="http://localhost/php/project/eCommarce/image/congratulation.png" alt="congratulation" width="300px"/>
        <p class="text-success text-center p-2 bg-light shadow-sm">Product Purchase Success</p>
      </div>
      <div class="none" id="errormessage">
        <img src="http://localhost/php/project/eCommarce/image/error.png" alt="congratulation" width="300px"/>
        <p class="text-danger text-center p-2 bg-light shadow-sm" id="textmsg"></p>
      </div>

    </div>
    <div class="modal-footer mx-auto">
      <button type="button" class="btn btn-secondary" data-bs-dismiss="modal"> <a href="http://localhost/php/project/eCommarce/index.php">Ok</a> </button>
    </div>
  </div>
</div>
</div>
<!-- modal coding End -->
<script type="text/javascript" src="../asets/header.js"></script>
<script type="text/javascript" src="webpage-js/buy_product.js"></script>
  </body>
</html>
