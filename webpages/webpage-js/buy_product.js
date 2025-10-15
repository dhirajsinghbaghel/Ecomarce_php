

$(document).ready(function () {
  buyCheckLogin();
})
function buyCheckLogin() {
  var checkLogin = sessionStorage.getItem("token");
  if (checkLogin!=null) {
    $.ajax({
      type:"POST",
      url:"http://localhost/php/project/eCommarce/userApi/commanApi/verifyauthApi.php",
      data:{
        'token':checkLogin
      },
      success:function (res) {
        var response = JSON.parse(res);
         var emailId = response.email;
         $("#logintxt").html(emailId);
         $("#registerTxt").addClass("d-none");
         $("#logoutTxt").removeClass("d-none");
         $("#logintxt a").attr('href',"#");
      },
      error:function(error) {

        var design = `<a href="http://localhost/php/project/eCommarce/webpages/login.php" class="dropdown-item"> <i class="fa fa-sign-out"></i>Login</a>`;
        $("#logintxt").html(design);
        $("#registerTxt").removeClass("d-none");
        $("#logoutTxt").addClass("d-none");
      }
    })
  }else {
    var design = `<a href="http://localhost/php/project/eCommarce/webpages/login.php" class="dropdown-item"> <i class="fa fa-sign-out"></i>Login</a>`;
    $("#logintxt").html(design);
    $("#registerTxt").removeClass("d-none");
    $("#logoutTxt").addClass("d-none");
  }

}

$(document).ready(function() {
  var url = location.href;
  var productid = url.split("id=")[1];
  $.ajax({
    type: "POST",
    url: "http://localhost/php/project/eCommarce/userApi/commanApi/getBuyProductApi.php",
    data: {
      "token": sessionStorage.getItem("token"),
      "productid": productid
    },
    success: function(res) {
      var response = JSON.parse(res);
      var data = response.data;

      var productid = data.id;
      var front_pic = data.front_pic.replace("../", "");
      var back_pic = data.back_pic.replace("../", "");
      var left_pic =data.left_pic.replace("../", "");
      var top_pic =data.top_pic.replace("../", "");
      var bottom_pic = data.bottom_pic.replace("../", "");
      var right_pic= data.right_pic.replace("../", "");
      var product_name = data.product_name;
      var product_price ="<i class='fa fa-rupee'></i>"+data.product_price;
      var brand_name = data.brand_name;
      var product_desc = data.product_desc;
      var product_Quantity = Number(data.product_qnt);

      $(".imagebg").css({
        background:"url("+left_pic+")",
        backgroundSize:"100% 100%"
      });

      if (product_Quantity<5 && product_Quantity>0) {
        $("#product_availblility").html("Only "+product_Quantity+" Products Left");
        $("#product_availblility").css({'color':'red'});
      }

      if (product_Quantity>=10 && product_Quantity<15) {
        $("#product_availblility").html("Only "+product_Quantity+" Products Left");
        $("#product_availblility").css({'color':'green'});
      }
      if (product_Quantity==0) {
        $("#product_availblility").html("Out of stock");
        $("#product_availblility").css({'color':'red'});
        $("#buyBtn").attr('disabled',true);
        $("#product_Quantity").attr('disabled',true);
      }

      $("#product_Quantity").on('input',function () {
        var inputqnt = $(this).val();
        if (inputqnt>product_Quantity) {
          $("#product_availblility").html("Only "+product_Quantity+" Products Left");
          $("#product_availblility").css({'color':'red'});
            $("#buyBtn").attr('disabled',true);
        }else {
          $("#product_availblility").html("");
            $("#buyBtn").removeAttr('disabled');
        }
      });

        $("#productpic").attr("src",front_pic);
        $("#product_name").html(product_name);
        $("#brand_name").html(brand_name);
        $("#product_price").html(product_price);
        $("#product_desc").html(product_desc);
        $("#buyBtn").attr("productid",productid);
        var allpics = [front_pic,back_pic,left_pic,right_pic,top_pic,bottom_pic];
        var allshowcase = ["front_pic","back_pic","left_pic","right_pic","top_pic","bottom_pic"];
        for (var i = 0; i < allpics.length; i++) {
          var tmplink = allpics[i];
          var selectclass = allshowcase[i];
          $(".showcase_"+selectclass).attr("imageLink",tmplink);
          $(".showcase_"+selectclass).css({
            background:"url("+tmplink+")",
            backgroundSize:"cover"
          });

        }
        $(".tmp_pic").click(function () {
        var url =   $(this).attr("imageLink");
        $(".imagebg").css({
          background:"url("+url+")",
          backgroundSize:"100% 100%"
        });

        $(".imagebg").removeClass("animate__animated animate__zoomIn");
        setTimeout(function () {
          $(".imagebg").addClass("animate__animated animate__zoomIn");
        },10)
        })

    },
    error:function (error) {
      if (error.status==401) {
        window.location="http://localhost/php/project/eCommarce/webpages/login.php";
      }
    }
  })


  // buybtn click code Start

  $("#buyBtn").click(function() {

    var productid = $(this).attr("productid");
    var input = document.getElementsByClassName("buyMethod");
    var check = false;
    var method = "";
    for (var i = 0; i < input.length; i++) {
      if (input[i].checked) {
        check = input[i].checked;
        method = input[i].value
      }

    }
    if (check) {
      var qty = $("#product_Quantity").val();
      if (qty != 0 && qty != "") {
        if (method == "online") {
          var token = sessionStorage.getItem("token");
          var pincode = $("#pincodeinput").val();

          $.ajax({
            type: "POST",
            url: "http://localhost/php/project/eCommarce/userApi/commanApi/checkDeliveryArea.php",
            data: {
              "token": sessionStorage.getItem("token"),
              "pincode": $("#pincodeinput").val()
            },
            beforeSend:function () {
                $("#buyBtn").attr("disabled",true);
                $("#buyBtn").html("Loading...");

            },
            success: function(res) {
              $("#buyBtn").removeAttr("disabled");
              $("#buyBtn").html("Buy Now");
              var response = JSON.parse(res);
              response = response.data;
              var days = response.days;
              var id = response.id;
              window.location = "http://localhost/php/project/eCommarce/payment/verifyauth.php?productid="+productid+"&&token="+token+"&&mode="+method+"&&qty="+qty+"pincode="+pincode;
            },
            error:function (error) {
              $("#checkdeleveybtn").removeAttr("disabled");
              if (error.status==404) {
                $("#deliverymssage").html("Delivery Not Availble This Area !!.");
                $("#buyBtn").attr("disabled",true);
                $("#deliverymssage").css({
                  color:"red"
                });
              }
              if (error.status==401) {
                window.location="http://localhost/php/project/eCommarce/webpages/login.php";
              }
            }
          })






        }else {
          // offline payment option coding
          $.ajax({
            type:"POST",
            url:"http://localhost/php/project/eCommarce/userApi/commanApi/buyProductOfflineApi.php",
            data:{
              token:sessionStorage.getItem("token"),
              productid:productid,
              qty:qty,
              pincode:$("#pincodeinput").val()
            },
            success:function (res) {
                $("#buymassagemodal").modal('show');
                $("#errormessage").addClass('d-none');
                $("#successmessage").removeClass('d-none');
            },
            error:function (error) {
              $("#buymassagemodal").modal('show');
              $("#successmessage").addClass('d-none');
              $("#errormessage").removeClass('d-none');
              if (error.status==405) {
                $("#textmsg").html("Delivery Not Available This Location !!");
              }
              if (error.status==404) {
                $("#textmsg").html("Product Not Availble ! try after some time");
              }
              if (error.status==501) {
                $("#textmsg").html("Internal Server Error ! try after some time");
              }
              if (error.status==401) {
                $("#textmsg").html("Unauthorised Please Login Now");
                setTimeout(function () {
                  window.location = "http://localhost/php/project/eCommarce/webpages/login.php";
                },1500)

              }
            }
          })
        }

      } else {
        alert("Please Select Valid Quntity");
      }
    } else {
      alert("Oops ! Please Select Payment Method");
    }

  })


  // buybtn click code end


  $("#checkdeleveybtn").click(function () {
    $.ajax({
      type: "POST",
      url: "http://localhost/php/project/eCommarce/userApi/commanApi/checkDeliveryArea.php",
      data: {
        "token": sessionStorage.getItem("token"),
        "pincode": $("#pincodeinput").val()
      },
      beforeSend:function () {
        $("#checkdeleveybtn").attr("disabled",true);
        $("#deliverymssage").html("wait...");
      },
      success: function(res) {
        $("#checkdeleveybtn").removeAttr("disabled");

        var response = JSON.parse(res);
        response = response.data;
        var days = response.days;
        var id = response.id;
        $("#buyBtn").removeAttr("disabled");
        $("#deliverymssage").html("You can expect delivery within "+days+" days.");
        $("#deliverymssage").css({
          color:"green"
        });
      },
      error:function (error) {
        $("#checkdeleveybtn").removeAttr("disabled");
        if (error.status==404) {
          $("#deliverymssage").html("Delivery Not Availble This Area !!.");
          $("#buyBtn").attr("disabled",true);
          $("#deliverymssage").css({
            color:"red"
          });
        }
        if (error.status==401) {
          window.location="http://localhost/php/project/eCommarce/webpages/login.php";
        }
      }
    })
  })

})
