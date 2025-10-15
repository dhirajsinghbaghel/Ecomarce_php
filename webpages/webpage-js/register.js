$(document).ready(function() {
  $("#register_form").submit(function(event) {
    event.preventDefault();
    var regpassword = $("#reg_password").val();
    var confirmpasword = $("#reg_cpassword").val();
    if (regpassword == confirmpasword) {
      $.ajax({
        type: "POST",
        url: "http://localhost/php/project/eCommarce/userApi/auth/userRegisterApi.php",
        beforeSend: function() {
          $("#registerbtn").html("Loading ...");
          $("#registerbtn").attr("disabled", true);
        },
        data: {
          "firstName": $("#fname").val(),
          "lastName": $("#lname").val(),
          "email": $("#reg_email").val(),
          "mobile": $("#mobile").val(),
          "password": $("#reg_password").val(),
        },
        success: function(res) {
          $("#registerbtn").html("Register Now");
          $("#registerbtn").removeAttr("disabled");
          var toastElList = [].slice.call(document.querySelectorAll('#registertoastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show())
          $("#registertoastHeader").removeClass("bg-danger");
          $("#registertoastHeader").addClass("bg-success");
          $("#registertoast_message").html("Registration Success. Otp Send Your Email Verify account");
          $("#register_form").addClass("d-none");
          $("#register_otp_verify").removeClass('d-none');
          VerifyEmail_otp_register();
          setTimeout(function() {
            toastList.forEach(toast => toast.hide())
            // window.location = "http://localhost/php/project/eCommarce/webpages/login.php"
          }, 3000)

        },
        error: function(err) {
          $("#registerbtn").html("Register Now");
          $("#registerbtn").removeAttr("disabled");


          var toastElList = [].slice.call(document.querySelectorAll('#registertoastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show());
          $("#registertoastHeader").removeClass("bg-success");
          $("#registertoastHeader").addClass("bg-danger");

          if (err.status == 409) {
            $("#registertoast_message").html("User Already Register? Login Now");
          }
          if (err.status == 500) {
            $("#registertoast_message").html("Somthing Went Wrong Try After Some Time");
          }
          setTimeout(function() {
            toastList.forEach(toast => toast.hide())
          }, 3000)
        }



      })
    } else {
      var toastElList = [].slice.call(document.querySelectorAll('#registertoastMessage'))
      var toastList = toastElList.map(function(toastEl) {
        return new bootstrap.Toast(toastEl)
      })
      toastList.forEach(toast => toast.show());
      $("#registertoastHeader").removeClass("bg-success");
      $("#registertoastHeader").addClass("bg-danger")
      $("#registertoast_message").html("Password & Confirm Password Not Should Be Same.");
      setTimeout(function() {
        toastList.forEach(toast => toast.hide())
      }, 3000)
    }

  })

});




function VerifyEmail_otp_register() {
  $("#register_otp_verify").submit(function(event) {
    event.preventDefault();
    $.ajax({
      type: "POST",
      url: "http://localhost/php/project/eCommarce/userApi/auth/user_verify_email_otp.php",
      beforeSend: function() {
        $("#registerotpbtn").html("Loading ...");
        $("#registerotpbtn").attr("disabled", true);
      },
      data: {
        "email": $("#reg_email").val(),
        "otp": $("#reg_otpinput").val()
      },
      success: function(res) {
        $("#registerotpbtn").html("Verify");
        $("#registerotpbtn").removeAttr("disabled");
        var toastElList = [].slice.call(document.querySelectorAll('#registertoastMessage'))
        var toastList = toastElList.map(function(toastEl) {
          return new bootstrap.Toast(toastEl)
        })
        toastList.forEach(toast => toast.show())
        $("#registertoastHeader").removeClass("bg-danger");
        $("#registertoastHeader").addClass("bg-success");
        $("#registertoast_message").html("Verification Complete.");
        $("#register_form").addClass("d-none");
        $("#register_otp_verify").removeClass('d-none');
        setTimeout(function() {
          toastList.forEach(toast => toast.hide())
          window.location = "http://localhost/php/project/eCommarce/webpages/login.php"
        }, 2000)
      },
      error: function(err) {
        $("#registerotpbtn").html("Verify");
        $("#registerotpbtn").removeAttr("disabled");


        var toastElList = [].slice.call(document.querySelectorAll('#registertoastMessage'))
        var toastList = toastElList.map(function(toastEl) {
          return new bootstrap.Toast(toastEl)
        })
        toastList.forEach(toast => toast.show());
        $("#registertoastHeader").removeClass("bg-success");
        $("#registertoastHeader").addClass("bg-danger");

        if (err.status == 400) {
          $("#registertoast_message").html("Incorrect OTP ! Enter Correct Otp.");
        }
        if (err.status == 500) {
          $("#registertoast_message").html("Somthing Went Wrong Try After Some Time");
        }
        setTimeout(function() {
          toastList.forEach(toast => toast.hide())
          // window.location = "http://localhost/php/project/eCommarce/webpages/login.php"
        }, 3000)
      }
    })
  });
}



// login form coding start
$(document).ready(function () {
  $("#login_form").on('submit',function(event) {
    event.preventDefault();
    $.ajax({
      type: "POST",
      url: "http://localhost/php/project/eCommarce/userApi/auth/user_loginApi.php",
      beforeSend: function() {
          $("#loginBtn").html("Login Procecing..");
          $("#loginBtn").attr('disabled',true);
      },
      data: {
        email: $("#login_email").val(),
        password: $("#login_password").val()
      },
      success: function(res,xhr,status) {
        $("#loginBtn").html("Login");
        $("#loginBtn").removeAttr('disabled');

            if(status.status=='200'){
                var response = JSON.parse(res);
                var token = (response.token);
                sessionStorage.setItem("token",token);

                var toastElList = [].slice.call(document.querySelectorAll('#logintoastMessage'))
                var toastList = toastElList.map(function(toastEl) {
                  return new bootstrap.Toast(toastEl)
                })
                toastList.forEach(toast => toast.show())
                $("#logintoastHeader").removeClass("bg-danger");
                $("#logintoastHeader").addClass("bg-success");
                $("#logintoast_message").html("Login Success.");
                setTimeout(function() {
                  toastList.forEach(toast => toast.hide())
                  window.location = "http://localhost/php/project/eCommarce/index.php"
                }, 2000)
            };
            if(status.status=='201'){
              $("#login_form").addClass("d-none");
              $("#login_otp_verify").removeClass('d-none');

              var toastElList = [].slice.call(document.querySelectorAll('#logintoastMessage'))
              var toastList = toastElList.map(function(toastEl) {
                return new bootstrap.Toast(toastEl)
              })
              $("#logintoastHeader").removeClass("bg-danger");
              $("#logintoastHeader").addClass("bg-success");
              toastList.forEach(toast => toast.show())

              $("#logintoast_message").html("Login Success. Otp Send Your Email Verify account");

              setTimeout(function() {
                toastList.forEach(toast => toast.hide())
              }, 3000);

                $("#login_otp_verify").on('submit',function (event) {
                  event.preventDefault();
                  $.ajax({
                    type:"POST",
                    url:"http://localhost/php/project/eCommarce/userApi/auth/user_verify_email_otp.php",
                    data:{
                        email: $("#login_email").val(),
                        otp:$("#login_otpinput").val(),
                    },
                    beforeSend:function () {
                      $("#loginotpbtn").html("Plese Wait...")
                      $("#loginotpbtn").removeAttr('disabled');
                    },
                    success:function (res) {
                      $("#loginotpbtn").html("Verify");
                      $("#loginotpbtn").removeAttr('disabled');
                      var response = JSON.parse(res);
                      var token = (response.token);
                      sessionStorage.setItem("token",token);

                      var toastElList = [].slice.call(document.querySelectorAll('#logintoastMessage'))
                      var toastList = toastElList.map(function(toastEl) {
                        return new bootstrap.Toast(toastEl)
                      })
                      toastList.forEach(toast => toast.show())
                      $("#logintoastHeader").removeClass("bg-danger");
                      $("#logintoastHeader").addClass("bg-success");
                      $("#logintoast_message").html("Email Verifyed");
                      setTimeout(function() {
                        toastList.forEach(toast => toast.hide())
                        window.location = "http://localhost/php/project/eCommarce/index.php"
                      }, 2000)
                    },
                    error:function (error) {
                      $("#loginotpbtn").html("Verify");
                      $("#loginotpbtn").removeAttr('disabled');
                      var toastElList = [].slice.call(document.querySelectorAll('#logintoastMessage'))
                      var toastList = toastElList.map(function(toastEl) {
                        return new bootstrap.Toast(toastEl)
                      })
                      toastList.forEach(toast => toast.show())
                      $("#logintoastHeader").removeClass("bg-success");
                      $("#logintoastHeader").addClass("bg-danger");
                      $("#logintoast_message").html("Verification Failed ! Wrong Otp");
                      setTimeout(function() {
                        toastList.forEach(toast => toast.hide())

                      }, 2000)
                    }
                  })
                });
            };
      },
      error: function() {
        $("#loginBtn").html("Login");
        $("#loginBtn").removeAttr('disabled');

        var toastElList = [].slice.call(document.querySelectorAll('#logintoastMessage'))
        var toastList = toastElList.map(function(toastEl) {
          return new bootstrap.Toast(toastEl)
        })
        toastList.forEach(toast => toast.show())
        $("#logintoastHeader").removeClass("bg-success");
        $("#logintoastHeader").addClass("bg-danger");
        $("#logintoast_message").html("Login Failed!Invalid Credential");
        setTimeout(function() {
          toastList.forEach(toast => toast.hide())

        }, 2000)
      }
    })
  });
});




// login from coding end
