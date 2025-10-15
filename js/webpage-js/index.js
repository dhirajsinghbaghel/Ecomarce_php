$(document).ready(function() {

  $.ajax({
    type: "GET",
    url: "userApi/commanApi/getShowcaseApi.php",
    success: function(res) {
      var res = JSON.parse(res).data;

      for (var i = 0; i < res.length; i++) {
        var button = res[i].button;
        var title = res[i].tittle;
        var subtitle = res[i].subtitel;

        var title_fontsize = res[i].titile_fontsize;
        var subtitle_fontsize = res[i].subtitle_fontsize;
        var title_color = res[i].title_color;
        var subtitle_color = res[i].subtitle_color;
        var v_align = res[i].v_align;
        var h_align = res[i].h_align;
        var image = res[i].image;
        var activeClass = i == 0 ? 'active' : '';
        var design = `
        <div class="carousel-item ${activeClass}">
        <img src="data:image/png;base64,${image}" class="d-block" />
          <div class="carousel-caption" style="top:0px">
            <div class="d-flex h-100" style="justify-content:${h_align};align-items:${v_align};">
                <h3 class="animate__animated animate__flip animate_delay-2s" style="color:${title_color};font-size:${title_fontsize};position:absolute;">${title}</h3>
                <h3 class="animate__animated animate__flip animate_delay-2s" style="color:${subtitle_color};font-size:${subtitle_fontsize};position:absolute; top:100px;">${subtitle}</h3>
                <div class="shocase_txt showcase_btnPreview_area" style="margin-top:200px;">
                  ${button}
                </div>
            </div>

          </div>
      </div>`;
        $("#carosoulBox").append(design);
        var indicatorDesign = `
    <button type="button" data-bs-target="#homeCarousel" data-bs-slide-to="${i}" class="active"></button>`
        $("#carouselIndicaterBox").append(indicatorDesign);

      }



    },
    error: function() {

    }
  })
})

$(document).ready(function() {
  getTrandingProducts();
  getAllproducts();

})
// trending showcase product coding Start
function getTrandingProducts() {
  $.ajax({
    type: "GET",
    url: "http://localhost/php/project/eCommarce/userApi/commanApi/getTrandingproductsApi.php",
    success: function(res) {
      var data = JSON.parse(res);
      data = data.data;
      for (var i = 0; i < data.length; i++) {
        var response = data[i];

        if (response.direction == "top_left") {
          $(".top-left").attr('src', response.pic);
          $(".top_left_text").html(response.label);
        }
        if (response.direction == "top_right") {
          $(".top-right").attr('src', response.pic);
          $(".top_right_text").html(response.label);
        }
        if (response.direction == "bottom_left") {
          $(".bottom-left").attr('src', response.pic);
          $(".bottom_left_text").html(response.label);
        }
        if (response.direction == "bottom_right") {
          $(".right_bottom").attr('src', response.pic);
          $(".right_bottom_text").html(response.label);
        }
        if (response.direction == "center") {
          $(".center").attr('src', response.pic);
          $(".center_text").html(response.label);
        }

      }
    }
  })
}

// trending showcase product coding end

// get all product coding Start

function getAllproducts() {
  $.ajax({
    type: "GET",
    url: "http://localhost/php/project/eCommarce/userApi/commanApi/getproductApi.php",
    success: function(res) {
      var data = JSON.parse(res);
      data = data.data;
      var show_products = document.getElementById("show_products");
      show_products.innerHTML = "";
      for (var i = 0; i < data.length; i++) {
        var response = data[i];
        var productid = response.id;
        var frontPic = response.front_pic;
        var brandName = response.brand_name;
        var productName = response.product_name;
        var productPrice = response.product_price;

        frontPic = frontPic.replace("../../", "");

        var design = `<div class="col-md-3 mb-3 animate__animated animate__zoomIn">
              <div class="card">
                <div class="card-body" style="background:#ddd;">
                  <img src="${frontPic}" alt="Products" style="width:100%; height:200px;">
                  <div class="text-center">
                    <span class="d-block">${brandName}</span>
                    <span class="d-block">${productName}</span>
                    <span class="d-block"> <i class="fa fa-rupee"></i> ${productPrice} </span>
                    <i class="fa fa-star text-warning"></i>
                    <i class="fa fa-star text-warning"></i>
                    <i class="fa fa-star text-warning"></i>
                    <i class="fa fa-star text-warning"></i>
                    <i class="fa fa-star text-warning"></i>

                  </div>
                </div>
                <div class="card-footer mx-auto">
                  <button productname="${productName}" productprice="${productPrice}" productid="${productid}" brandname="${brandName}" frontpic="${frontPic}" class="btn btn-danger rounded-0 mr-2 btn-sm add_cart_btn"> <i class="fa fa-shoping-cart"></i> Add to cart </button>
                  <button class="btn btn-primary rounded-0 mr-2 btn-sm"> <i class="fa fa-shoping-bag"></i> Buy Now</button>

                </div>
              </div>
            </div>`;


        show_products.innerHTML += design;

      }
      storeCart();
    }
  })
}

//  get all product coding end



// store cart code start
function storeCart() {
  $(".add_cart_btn").each(function() {
    $(this).click(function() {
      var btn = this;
      var checkLogin = sessionStorage.getItem("token");
      if (checkLogin != null) {
        var pic = $(this).attr("frontpic");
        var brandname = $(this).attr("brandname");
        var productname = $(this).attr("productname");
        var productprice = $(this).attr("productprice");
        var productid = $(this).attr("productid");
        var data = {
          'pic': pic,
          'brandname': brandname,
          'productname': productname,
          'productprice': productprice,
          'productid': productid,
          'token':sessionStorage.getItem("token")

        };

        $.ajax({
          type: "POST",
          url: "http://localhost/php/project/eCommarce/userApi/commanApi/StoreCart_productApi.php",
          data:data,
          beforeSend:function functionName() {
            $(btn).html("Proccesing....");
            $(btn).attr('disabled',true);
          },
          success: function(res) {
            window.alert("Product added to cart");
            $(btn).html("Go to cart");
            $(btn).attr('disabled',true);
            getcartCount();
          },
          error:function (error) {
            $(btn).html("Add to cart");
            $(btn).removeAttr('disabled');
            if(error.status==409){
              alert("Product Already Added");
            };
          }
        })

      } else {
        window.location = "http://localhost/php/project/eCommarce/webpages/login.php";
      }





    })
  })
}

// store cart code end
