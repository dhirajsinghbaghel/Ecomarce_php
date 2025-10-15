$(document).ready(function () {
  privacygetBrandings();
});

function privacygetBrandings() {
  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/userApi/commanApi/usergetBranding.php",
    success:function (res) {
      var data = JSON.parse(res);
      data = data.data[0];
      var  privacy =data.privacy;
      var  cookies =data.cookies;
      var  terms =data.terms;
      if ($("#privacyDetails").length>0) {
            $("#privacyDetails").html(privacy);
      }
      if ($("#cookiesDetails").length>0) {
            $("#cookiesDetails").html(cookies);
      }
      if ($("#termsDetails").length>0) {
            $("#termsDetails").html(terms);
      }

    }
  })
}
