//tranding products coding start
$(document).ready(function () {
  $(".upload-icon").each(function () {
    $(this).click(function () {
      var button = this;
      var input = document.createElement("INPUT");
      input.type = "file";
      input.accept = "image/*";
      input.click();
      input.onchange = function () {
        var file = this.files[0];
        var url = URL.createObjectURL(file);
        var box = button.parentElement.parentElement;
        var img = box.getElementsByTagName("IMG")[0];
        img.src = url;

        var labelinput = box.getElementsByTagName("INPUT")[0];
        var addbutton = box.getElementsByTagName("BUTTON")[2];

        addbutton.onclick = function () {
          var direction = $(this).attr("direction");
          var label = labelinput.value.trim();
          var formdata = new FormData();

          formdata.append("label", label);
          formdata.append("direction", direction);
          formdata.append("pic", file);
          formdata.append("token", sessionStorage.getItem("_auth_token_"));


          $.ajax({
            type: "POST",
            url: "http://localhost/php/project/eCommarce/adminApi/commanApi/createTranding_productApi.php",
            data: formdata,
            contentType: false,
            processData: false,
            cache: false,
            beforeSend: function () {
              addbutton.innerHTML = "Wait..";
              addbutton.disabled = true;
            },
            success: function () {
              alert("Trending Product Created");
              addbutton.innerHTML = "Add";
              addbutton.disabled = false;
            },
            error: function () {
              alert("Error while uploading");
              addbutton.innerHTML = "Add";
              addbutton.disabled = false;
            }
          });

        };
      };
    });
  });
});

//tranding products coding end
