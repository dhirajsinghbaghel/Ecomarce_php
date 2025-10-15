var login_Msg = document.getElementById('login_Msg');
login_Msg= ""

$(document).ready(function () {
  $("#adminloginfrm").submit(function (e) {
    e.preventDefault();
    var email = document.getElementById('email');
    var password = document.getElementById('password');
    if (email.value!="") {
      if (password.value!="") {
        $.ajax({
          type:"POST",
          url:"adminApi/auth/loginApi.php",
          beforeSend:function () {
            $("#adminloginbtn").addClass('d-none');
            $("#adminLoadibtn").removeClass('d-none');
          },
          data:{
            email:email.value,
            password:password.value
          },
          success:function (res) {
            $("#adminloginbtn").removeClass('d-none');
            $("#adminLoadibtn").addClass('d-none');
            var toastElList=[].slice.call(document.getElementsByClassName("adminlogintost"));
            var toastList = toastElList.map(function (toastEl) {
              return new bootstrap.Toast(toastEl)
            });
            toastList.forEach(toast=>toast.show());
            var resobj = JSON.parse(res);
            $("#toastbg").removeClass("bg-danger text-white");
            $("#toastbg").addClass("bg-success text-white");
            $("#login_Msg").html(resobj.message);
            sessionStorage.setItem("_auth_token_",resobj.token);
            setTimeout(function () {
              toastList.forEach(toast=>toast.hide());
              window.location="adminPages/adminHome.html?token="+resobj.token;
            },2000)
          },
          error:function (error) {
            $("#adminloginbtn").removeClass('d-none');
            $("#adminLoadibtn").addClass('d-none');
            if (error.status==401) {
              var toastElList=[].slice.call(document.getElementsByClassName("adminlogintost"));
              var toastList = toastElList.map(function (toastEl) {
                return new bootstrap.Toast(toastEl)
              });
              toastList.forEach(toast=>toast.show());
              var resobj = JSON.parse(error.responseText);
              $("#toastbg").removeClass("bg-success text-white");
              $("#toastbg").addClass("bg-danger text-white");
              $("#login_Msg").html(resobj.message);
              setTimeout(function () {
                toastList.forEach(toast=>toast.hide());
              },5000)
            }
          }
        })
      }else {
        password.style.border="1px solid red";
        $("#error_Message").html("Oops ! Enter Login password .");
        $(password).click(function () {
          password.style.border="1px solid gray";
          $("#error_Message").html("");
        });
      }
    }else {
      email.style.border="1px solid red";
      $("#error_Message").html("Oops ! Enter Login Email Id.");
      $(email).click(function () {
        email.style.border="1px solid gray";
        $("#error_Message").html("");
      });
    }
  });
});
