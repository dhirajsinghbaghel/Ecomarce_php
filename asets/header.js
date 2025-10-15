
$(document).ready(function () {
  getAllCategory();

  getBranding();
  getAllCategoryFooter();
  getcartCount();
});

function getAllCategory() {
  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/userApi/commanApi/usergetAllCategories.php",
    success:function (res) {
      var data = JSON.parse(res);
      data = data.data;

      $(data).each(function (index,item) {
        var cate_name = item.category_name;
        var cate_id = item.id;
        var design= `<li class="nav-item"><a href="http://localhost/php/project/eCommarce/webpages/products.php?cate_name=${cate_id}" class="nav-link">${cate_name}</a></li>`;
        $("#MenuBox").append(design);
      })
    }
  })
}

function getBranding() {
  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/userApi/commanApi/usergetBranding.php",
    success:function (res) {
      var data = JSON.parse(res);
      data = data.data[0];
      var  url =data.brand_logo;
      url = "data:image/png;base64,"+url;
      var img = document.createElement("IMG");
      img.src = url;
      $("#brandIcon").append(img);

    }
  })
}

function getAllCategoryFooter() {
  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/userApi/commanApi/usergetAllCategories.php",
    success:function (res) {
      var response = JSON.parse(res);
       var data = response.data;
       $(data).each(function (index,item) {
         var cName =  item.category_name;
         var cid = item.id;
         var aTag = document.createElement("A");
         aTag.innerHTML = cName;
         aTag.className = "nav-link text-white d-block";
         $("#footerCategoriesDetails").append(aTag);
       })
    }
  })
}


// check login code start
checkLogin();
function checkLogin() {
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
         
         var design = `<a href="http://localhost/php/project/eCommarce/webpages/profile.php" class="dropdown-item"> <i class="fa fa-sign-out"></i>${emailId}</a>`;
         $("#logintxt").html(design);
      },
      error:function() {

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

// check login code end


// getcartCount start

function getcartCount() {
  var check = sessionStorage.getItem("token");
  if (check!=null) {
    $.ajax({
      type:"POST",
      url:"http://localhost/php/project/eCommarce/userApi/commanApi/getCartCountApi.php",
      data:{
        'token':check
      },
      success:function (res) {
        var response = JSON.parse(res);
        var count = response.count;
        $("#cartNumber").removeClass("d-none");
        $("#cart_count").html(count);

      },
      error:function() {
        $("#cartNumber").addClass("d-none");
        $("#cart_count").html("");
      }
    })
  }else {
    $("#cartNumber").addClass("d-none");
    $("#cart_count").html("");
  }
}

// getcartCount end



// logout coding start
$("#logoutTxt").click(function () {
  var checkLogin = sessionStorage.getItem("token");

  if (checkLogin!=null) {
    var isconfirm = window.confirm("Are you sure to logout");
      if (isconfirm) {
        sessionStorage.removeItem("token");
        setTimeout(function () {
          window.location.reload();
        },2000)
      }

    }

})

// logout coding end
