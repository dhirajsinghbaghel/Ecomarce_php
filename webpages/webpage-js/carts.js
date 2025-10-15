window.onload = function() {
  readCartItems();
}

function readCartItems() {
  $.ajax({
    type: "GET",
    url: "http://localhost/php/project/eCommarce/userApi/commanApi/getAllcarts_itemApi.php",
    data: {
      "token": sessionStorage.getItem("token")
    },
    success: function(res) {
      var response = JSON.parse(res);
      var alldata = response.data;
      var cart_product_view = document.getElementById("cart_product_view");
      cart_product_view.innerHTML = "";
      for (var i = 0; i < alldata.length; i++) {
        var item = alldata[i];
        var id = item.id;
        console.log(item);
        var design = `
        <div class="card  mb-2">
          <div class="card-body d-flex justify-content-around">
            <div class="">
                <img src="../${item.productpic}" alt="${item.productpic}"  class="cartViewImage"/>
            </div>
            <div class="">
              <h3> ${item.brandname}</h3>
              <p>${item.productname}</p>
              <p> <i class="fa fa-rupee"></i> ${item.productprice}</p>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
              <i class="fa fa-star text-warning"></i>
            </div>
          </div>
          <div class="card-footer text-center ">
              <button type="button" name="button" class="btn p-2 btn-primary buy_now" productid=${item.productid}> <i class="fa fa-shopping-bag"></i> Buy Now</button>
                <button cartId=${id} index=${i} type="button" name="button" class="btn p-2 btn-danger delete_carts"> <i class="fa fa-trash"></i> Delete</button>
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
        `;
        cart_product_view.innerHTML += design;
      }
      deleteCarts();
      buyProducts();
    },
    error: function(error) {
      if(error.status==404){
        var design = `<button class="btn btn-light w-100 text-center shadow-lg"><h4>No Product Add to Cart</h4></button>`;
        cart_product_view.innerHTML += design;
      }
    }
  })
}

function deleteCarts() {
  $(".delete_carts").each(function() {
    $(this).click(function() {
      var btn = this;
      var id = $(this).attr("cartId");
      var index = $(this).attr("index");
      var loader = document.getElementsByClassName("spiner_loader")[index];
      var parent = btn.parentElement.parentElement;
      $.ajax({
        type: "POST",
        url: "http://localhost/php/project/eCommarce/userApi/commanApi/deletecarts_itemApi.php",
        data: {
          "token": sessionStorage.getItem("token"),
          "id":id
        },
        beforeSend:function () {
          $(loader).removeClass('d-none');
          $(btn).attr('disabled',true);
        },
        success: function(res) {
            parent.remove();
            getcartCount();
            readCartItems();
        },

      })
    })
  })
}


function buyProducts() {
  $(".buy_now").click(function () {
    var productid = $(this).attr('productid');
    window.location = "http://localhost/php/project/eCommarce/webpages/buy_product.php?id="+productid;
  })
}
