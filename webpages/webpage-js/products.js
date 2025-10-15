$(document).ready(function () {
  var link = location.href;
  link = link.split("cate_name=");
  var id = link[1];
  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/userApi/commanApi/categoryNameApi.php?cat_id="+id,
    beforeSend:function () {

    },
    success:function (res) {

      var obj = JSON.parse(res);
      var catename = obj.data.category_name;
      var categoryid = obj.data.id;
      $("#pricefilterbtn").attr('catId',categoryid);
      $("#productcategory_name").html(catename);
    }

  });

  // get brands name coding Start
  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/userApi/commanApi/getbrandNameApi.php?cat_id="+id,
    beforeSend:function () {

    },
    success:function (res) {
      var obj = JSON.parse(res);
      var data = obj.data;
        var ultag = document.createElement("UL");
        ultag.style.listStyle = "none";
      for (var i = 0; i < data.length; i++) {
        var branddetails = data[i];
        var brandId = branddetails.id;

        var atag = document.createElement("A");

        atag.innerHTML = branddetails.brand_name;
        atag.href="#";
        atag.className = "nav-link shadow-sm p-2 text-center bg-light mb-2";
        var litag =  document.createElement("LI");
        litag.append(atag);
        $(litag).attr('brand_id',brandId);
        litag.className= "shadow-lg  text-center bg-white";
        ultag.append(litag);
        $(".branddetails").append(ultag);
        $(litag).click(function () {
            var id = $(this).attr('brand_id');
            $.ajax({
              type:"GET",
              url:"http://localhost/php/project/eCommarce/userApi/commanApi/filtterBrandName.php?brand_id="+id,
              beforeSend:function () {

              },
              success: function(res) {
                var response = JSON.parse(res);
                var alldata = response.data;
                var cart_product_view = document.getElementById("productdetails");
                cart_product_view.innerHTML = "";
                for (var i = 0; i < alldata.length; i++) {
                  var item = alldata[i];
                  var id = item.product_id;

                  var frontpic = item.front_pic;
                  frontpic = frontpic.replace("../../","");
                  var design = `
                  <div class="col-md-4">
                  <div class="card  mb-2">
                    <div class="card-body ">
                      <div class="">
                          <img src="http://localhost/php/project/eCommarce/${frontpic}" alt="${frontpic}"  class="cartViewImage"/>
                      </div>
                      <div class="">
                        <h3> ${item.brand_name}</h3>
                        <p>${item.product_name}</p>
                        <p> <i class="fa fa-rupee"></i> ${item.product_price}</p>
                        <i class="fa fa-star text-warning"></i>
                        <i class="fa fa-star text-warning"></i>
                        <i class="fa fa-star text-warning"></i>
                        <i class="fa fa-star text-warning"></i>
                        <i class="fa fa-star text-warning"></i>
                      </div>
                    </div>
                    <div class="card-footer text-center ">
                        <button type="button" name="button" class="btn p-2 btn-primary buy_now" productid=${id}> <i class="fa fa-shopping-bag"></i> Buy Now</button>
                    </div>

                    <div class="spiner_loader text-center p-2 d-none">
                    <div class="spinner-grow text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                    </div>
                    <div class="spinner-grow text-secondary" role="status">
                      <span class="visually-hidden">Loading...</span>
                    </div>
                    <div class="spinner-grow text-success" role="status">
                      <span class="visually-hidden">Loading...</span>
                    </div>
                    <div class="spinner-grow text-danger" role="status">
                      <span class="visually-hidden">Loading...</span>
                    </div>
                    <div class="spinner-grow text-primary" role="status">
                    <span class="visually-hidden">Loading...</span>
                    </div>

                    </div>
                  </div>
                  </div>
                  `;
                  cart_product_view.innerHTML += design;
                }

                buyProducts();
              },
            });
        })
      }
    }

  })
  // get brands name coding end


  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/userApi/commanApi/getproductDetails.php?cat_id="+id,
    beforeSend:function () {

    },
    success: function(res) {
      var response = JSON.parse(res);
      var alldata = response.data;
      var cart_product_view = document.getElementById("productdetails");
      cart_product_view.innerHTML = "";
      for (var i = 0; i < alldata.length; i++) {
        var item = alldata[i];
        var id = item.product_id;

        var frontpic = item.front_pic;
        frontpic = frontpic.replace("../../","");
        var design = `
        <div class="col-md-4">
        <div class="card  mb-2">
          <div class="card-body ">
            <div class="">
                <img src="http://localhost/php/project/eCommarce/${frontpic}" alt="${frontpic}"  class="cartViewImage"/>
            </div>
            <div class="">
              <h3> ${item.brand_name}</h3>
              <p>${item.product_name}</p>
              <p> <i class="fa fa-rupee"></i> ${item.product_price}</p>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
            </div>
          </div>
          <div class="card-footer text-center ">
              <button type="button" name="button" class="btn p-2 btn-primary buy_now" productid=${id}> <i class="fa fa-shopping-bag"></i> Buy Now</button>
          </div>

          <div class="spiner_loader text-center p-2 d-none">
          <div class="spinner-grow text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
          </div>
          <div class="spinner-grow text-secondary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <div class="spinner-grow text-success" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <div class="spinner-grow text-danger" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <div class="spinner-grow text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
          </div>

          </div>
        </div>
        </div>
        `;
        cart_product_view.innerHTML += design;
      }

      buyProducts();
    },

  })


  // filter by price coding Start
  $("#pricefilterbtn").click(function () {
      var catid = $(this).attr('catId');
      var min = $("#minprice").val();
      var max = $("#maxprice").val();
      $.ajax({
        type:"POST",
        url:"http://localhost/php/project/eCommarce/userApi/commanApi/filtterpriceNameApi.php",
        data:{
          min:min,
          max:max,
          catId:catid
        },
        beforeSend:function () {

        },
        success: function(res) {
          var response = JSON.parse(res);
          var alldata = response.data;
          var cart_product_view = document.getElementById("productdetails");
          cart_product_view.innerHTML = "";
          for (var i = 0; i < alldata.length; i++) {
            var item = alldata[i];
            var id = item.product_id;

            var frontpic = item.front_pic;
            frontpic = frontpic.replace("../../","");
            var design = `
            <div class="col-md-4">
            <div class="card  mb-2">
              <div class="card-body ">
                <div class="">
                    <img src="http://localhost/php/project/eCommarce/${frontpic}" alt="${frontpic}"  class="cartViewImage"/>
                </div>
                <div class="">
                  <h3> ${item.brand_name}</h3>
                  <p>${item.product_name}</p>
                  <p> <i class="fa fa-rupee"></i> ${item.product_price}</p>
                  <i class="fa fa-star text-warning"></i>
                  <i class="fa fa-star text-warning"></i>
                  <i class="fa fa-star text-warning"></i>
                  <i class="fa fa-star text-warning"></i>
                  <i class="fa fa-star text-warning"></i>
                </div>
              </div>
              <div class="card-footer text-center ">
                  <button type="button" name="button" class="btn p-2 btn-primary buy_now" productid=${id}> <i class="fa fa-shopping-bag"></i> Buy Now</button>
              </div>

              <div class="spiner_loader text-center p-2 d-none">
              <div class="spinner-grow text-primary" role="status">
              <span class="visually-hidden">Loading...</span>
              </div>
              <div class="spinner-grow text-secondary" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
              <div class="spinner-grow text-success" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
              <div class="spinner-grow text-danger" role="status">
                <span class="visually-hidden">Loading...</span>
              </div>
              <div class="spinner-grow text-primary" role="status">
              <span class="visually-hidden">Loading...</span>
              </div>

              </div>
            </div>
            </div>
            `;
            cart_product_view.innerHTML += design;
          }

          buyProducts();
        },
      });
  })
  // filter by price coding End
});


function buyProducts() {
  $(".buy_now").click(function () {
    var productid = $(this).attr('productid');
    window.location = "http://localhost/php/project/eCommarce/webpages/buy_product.php?id="+productid;
  })
}
