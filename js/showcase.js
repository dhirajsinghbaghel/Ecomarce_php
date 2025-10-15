// show case codeing start

$(document).ready(function () {

  $("#showcase_img").on('change',function () {
  var   file = this.files[0];
  url = URL.createObjectURL(file);
    $("#showcase_img_tag").attr("src",url);
    $("#showcase_img_tag").css({
      width:'100%',
      height:'100%'
    })
  })

  $(".shocase_txt").click(function () {
    var element = this;
    var index = $(element).index();
    sessionStorage.setItem("Stxt_indexNum",index);
    $(".shocase_txt").each(function () {
      $(this).css({
        border:'',
        padding:"",
        boxShadow:""
      })
    })
    $(element).css({
      border:'1px solid white ',
      padding:"5px",
      boxShadow:"0px 2px 3px gray"
    })

    $("#showcase_txt_color").on('input',function () {
      var inum = sessionStorage.getItem("Stxt_indexNum");
      var txt = document.getElementsByClassName('shocase_txt')[inum];
      var haxcode = $(this).val();

      $(txt).css({
        'color':haxcode
      });
    })

    $("#showcase_txt_size").on('input',function () {
      var inum = sessionStorage.getItem("Stxt_indexNum");
      var txt = document.getElementsByClassName('shocase_txt')[inum];
      var size = $(this).val();

      $(txt).css({
        'fontSize':size+"px"
      });
    });


    $(element).dblclick(function () {
      $(element).css({
        border:'',
        padding:"",
        boxShadow:""
      })
    })


  })
  $(".shocase_align").click(function () {
    var position = $(this).attr("align_position");
    var align_style = $(this).attr("align_style");
    if (position=="H") {
      $("#showcase_img_preview").css({
        'justifyContent':align_style
      })
    }
    if (position=="V") {
      $("#showcase_img_preview").css({
        'alignItems':align_style
      })
    }
  })
  $("#showcase_addBtn").click(function () {
      var aTag = document.createElement("A");
        aTag.href = $("#showcase_btnUrl").val();
      aTag.innerHTML = $("#showcase_BtnName").val();
      var buttonTag = document.createElement("BUTTON");
      buttonTag.append(aTag);

      $(buttonTag).css({
        background:$("#showcase_btn_color").val(),
        width:$("#showcase_btn_size").val(),
        padding:"8px",
        border:'none',
        marginRight:"15px"
      });
      $(aTag).addClass("btn");

    $(".showcase_btnPreview_area").append(buttonTag);


  });
  $("#showcase_title").on('input',function () {
      $(".shocase_title").html($(this).val());
  });
  $("#showcase_subtitle").on('input',function () {
      $(".shocase_subtitle").html($(this).val());
  });
$("#showcase_submitform").submit('on',function (event) {
  event.preventDefault();
  var titel = $(".shocase_title").html();
  var titleColor = $(".shocase_title").css('color');
    var titleFontsize = $(".shocase_title").css('fontSize');
    console.log(titleFontsize);
  var subtitel = $(".shocase_subtitle").html();
  var subtitleColor = $(".shocase_subtitle").css('color');
  var subtitleFontsize = $(".shocase_subtitle").css('fontSize');
  var image = document.getElementById("showcase_img").files[0];
  var v_align = $("#showcase_img_preview").css('alignItems');
  v_align = v_align=="flex-start"?"flex-start":v_align;
    var h_align = $("#showcase_img_preview").css('justifyContent');
    h_align = h_align=="flex-start"?"flex-start":h_align;

  var token = sessionStorage.getItem("_auth_token_");
  var button = $(".showcase_btnPreview_area").html();
    button = button.trim();

  var formdata = new FormData();
    formdata.append("token",token);
    formdata.append("title",titel);
    formdata.append("subtitle",subtitel);
    formdata.append("image",image);
    var cssData = {
    "titleColor":titleColor,
    "titleFontsize":titleFontsize,
    "subtitleColor":subtitleColor,
    "subtitleFontsize":subtitleFontsize,
      "button":button,
      "v_align":v_align,
      "h_align":h_align
  };
    cssData = JSON.stringify(cssData);
  formdata.append("cssData",cssData);
    $.ajax({
  type:"POST",
  url:"../adminApi/commanApi/createShocaseApi.php",
  data:formdata,
  processData:false,
  contentType:false,
  cache:false,
  beforeSend:function () {

  },
  success:function (res) {
    var toastElList = [].slice.call(document.querySelectorAll('#showcasetoastMessage'))
      var toastList = toastElList.map(function(toastEl) {
        return new bootstrap.Toast(toastEl)
      })
      toastList.forEach(toast => toast.show())
      $("#showcasetoastHeader").removeClass("bg-danger");
      $("#showcasetoastHeader").addClass("bg-success");
      $("#showcasetoast_message").html("Showcase Created");

      setTimeout(function () {

        toastList.forEach(toast => toast.hide())
        window.location=location.href;

      },2000)
  },
  error:function (err) {
      var toastElList = [].slice.call(document.querySelectorAll('#showcasetoastMessage'))
        var toastList = toastElList.map(function(toastEl) {
          return new bootstrap.Toast(toastEl)
        })
        toastList.forEach(toast => toast.show())
        $("#showcasetoastHeader").removeClass("bg-success");
        $("#showcasetoastHeader").addClass("bg-danger");
        $("#showcasetoast_message").html("Somthing Wrong Try After Some Time");

        setTimeout(function () {
          toastList.forEach(toast => toast.hide())
        },3000)
  }
  })

})


});



$(document).ready(function(){
  $("#preview_btn").click(function(event){
    // event.preventDefault();
    var allData = $("#preview_design_test").html();
    var file = document.getElementById("showcase_img");
    file = file.files[0];
    // console.log(file);
    var formdata = new FormData();
    formdata.append("photo",file);
    // formdata.append("title",$("#title").val());
    // formdata.append("subtitle",$("#subtitle").val());
    formdata.append("allData",allData);
    // console.log(formdata);
    $.ajax({
      type:"POST",
      url:"http://localhost/php/project/eCommarce/adminApi/commanApi/previewApi.php",
      data:formdata,
      processData:false,
      contentType:false,
      cache:false,
      success:function(res){
        console.log(formdata);
        var page = window.open("about:blank");
        page.document.open();
        page.document.write(res);
        page.document.close();
      }
    })
  });
});
//show case coding end
