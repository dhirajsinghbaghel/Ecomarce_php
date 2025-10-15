$(document).ready(function () {

  // create branding coding start
  $("#CreateBranding").submit(function (e) {
    e.preventDefault();
    var formData = new FormData(this);
    formData.append("token",sessionStorage.getItem("_auth_token_"));
    $.ajax({
      type:"POST",
      url:"../adminApi/commanApi/createUpdate_BrandingApi.php",
      data:formData,
      processData:false,
      contentType:false,
      cache:false,
      beforeSend:function () {
        $("#brandding_btn").attr("disabled",true);
        $("#brandding_btn").html("Please Wait...");

      },
      success:function (res) {
        $("#brandding_btn").removeAttr("disabled");
        $("#brandding_btn").html("Create Branding");
        getBrandingDeatails();
        var toastElList = [].slice.call(document.querySelectorAll('#BrandingtoastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show())
          $("#BrandingtoastHeader").removeClass("bg-danger");
          $("#BrandingtoastHeader").addClass("bg-success");
          $("#Brandingtoast_message").html("Branding Created");

          setTimeout(function () {
            toastList.forEach(toast => toast.hide())
          },3000)


      },
      error:function () {
        $("#brandding_btn").removeAttr("disabled");
        $("#brandding_btn").html("Create Branding");

        var toastElList = [].slice.call(document.querySelectorAll('#BrandingtoastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show())
          $("#BrandingtoastHeader").removeClass("bg-success");
          $("#BrandingtoastHeader").addClass("bg-danger");
          $("#Brandingtoast_message").html("Somthing Wrong Try After Some Time");

          setTimeout(function () {
            toastList.forEach(toast => toast.hide())
          },3000)

      }
    })
  });
  // create branding coding end



});

$(document).ready(function () {

getBrandingDeatails();



  $("#editIcon").click(function () {
    var iconclassName = $("#brandEditIcon").attr("class");
    if (iconclassName=="fa fa-edit") {
      $("#brandEditIcon").removeClass("fa fa-edit");
      $("#brandEditIcon").addClass("fa fa-times");
      $("#workText").html("Update Branding");
      $("#brandding_btn").removeClass("d-none");
      $("#brandding_btn").html("Edit Branding");

      $("#brand_logo").removeAttr("disabled");
      $("#brand_logo").removeAttr("required");
      $("#brand_name").removeAttr("disabled");
      $("#domain_name").removeAttr("disabled");
      $("#domain_email").removeAttr("disabled");
      $("#facebook_url").removeAttr("disabled");
      $("#twitter_url").removeAttr("disabled");
      $("#terms").removeAttr("disabled");
      $("#privacy").removeAttr("disabled");
      $("#cookies").removeAttr("disabled");
      $("#about_us").removeAttr("disabled");
    }else {
      $("#brandEditIcon").removeClass("fa fa-times");
      $("#brandEditIcon").addClass("fa fa-edit");
      getBrandingDeatails();
    }


  })

});


function getBrandingDeatails(){
  $.ajax({
    type:"GET",
    url:"../adminApi/commanApi/get_BrandingApi.php",
    data:{
    token:sessionStorage.getItem("_auth_token_")
    },
    cache:false,
    beforeSend:function () {

    },
    success:function (res) {
    $("#brandding_btn").addClass("d-none");
    $("#editIcon").removeClass("d-none");
    $("#editIcon").addClass("d-block");

    var response =   JSON.parse(res);
    var data = response.data[0];
    $("#workText").html("Branding Details");
    $("#brand_name").val(data.brand_name);
    $("#domain_name").val(data.domain_name);
    $("#domain_email").val(data.domain_email);
    $("#facebook_url").val(data.facebook_url);
    $("#twitter_url").val(data.twitter_url);
    $("#terms").val(data.terms);
    $("#privacy").val(data.privacy);
    $("#cookies").val(data.cookies);
    $("#about_us").val(data.about_us);

    $("#brand_logo").attr("disabled",true);
    $("#brand_name").attr("disabled",true);
    $("#domain_name").attr("disabled",true);
    $("#domain_email").attr("disabled",true);
    $("#facebook_url").attr("disabled",true);
    $("#twitter_url").attr("disabled",true);
    $("#terms").attr("disabled",true);
    $("#privacy").attr("disabled",true);
    $("#cookies").attr("disabled",true);
    $("#about_us").attr("disabled",true);
  },
    error:function (error) {
      if (error.status== 401) {
        var toastElList = [].slice.call(document.querySelectorAll('#BrandingtoastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show())
          $("#BrandingtoastHeader").removeClass("bg-success");
          $("#BrandingtoastHeader").addClass("bg-danger");
          $("#Brandingtoast_message").html("Somthing Wrong Try After Some Time");

          setTimeout(function () {
            toastList.forEach(toast => toast.hide())
          },3000)
      }
      if (error.status==404) {
        $("#brandding_btn").removeClass("d-none");
        $("#workText").html("Create Branding");
        $("#editIcon").removeClass("d-block");
        $("#editIcon").addClass("d-none");

        var toastElList = [].slice.call(document.querySelectorAll('#BrandingtoastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show())
          $("#BrandingtoastHeader").removeClass("bg-success");
          $("#BrandingtoastHeader").addClass("bg-danger");
          $("#Brandingtoast_message").html(" Please ! Create Branding");

          setTimeout(function () {
            toastList.forEach(toast => toast.hide())
          },3000)
      }


    }
  })
}
