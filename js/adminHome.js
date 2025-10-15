//
var nextNum = 0;
console.log("test");
$(document).ready(function() {
  verifyToken();
});

function verifyToken() {
  var token = sessionStorage.getItem("_auth_token_");
  $.ajax({
    type: "POST",
    url: "../adminApi/auth/adminVerify.php",
    data: {
      token: token
    },
    success: function() {

    },
    error: function(error) {
      window.location = "../admin.html";
    }

  })
}


$(document).ready(function() {
  // dyNamicPagesRequest("brandDesign.php");
  $(".collapse_item").each(function() {
    $(this).click(function() {
      var link = $(this).attr("access-link");
      dyNamicPagesRequest(link);
    });
  })
})


function dyNamicPagesRequest(link) {
  $.ajax({
    type: "GET",
    url: "dynamicPages/" + link,
    xhr: function() {
      var req = new XMLHttpRequest();
      req.onprogress = function(e) {
        var per = (e.loaded * 100) / e.total;
        // console.log(e);
        var design = `
        <button class="btn btn-primary" type="button" disabled>
        <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
        <span role="status">Loading...</span>
        <span>${per}%</span>
        </button>
        `;
        $("#page").html(design);
      }
      return req;
    },
    success: function(res) {

      $("#page").html(res);

      // category page coding start
      if (link == "category.php") {
        getCategoryList(0, 5)
        // add field input creation code start
        $("#add_field_btn").click(function() {
          var input = document.createElement("INPUT");
          input.className = "form-control category_input mb-2 border-0";
          var plac = $(".category_input:first").attr("placeholder");
          input.placeholder = plac;
          // console.log(plac);
          $(".category_fields_area").append(input);
        });
        // add field input creation code end

        // create category code start
        $("#category_form").submit(function(e) {
          e.preventDefault();
          var allcategory = [];
          var len = $(".category_input").length;
          for (var i = 0; i < len; i++) {
            var cname = document.getElementsByClassName("category_input")[i].value;
            allcategory.push(cname);
          }
          var stringData = JSON.stringify(allcategory);
          $.ajax({
            type: "POST",
            url: "../adminApi/commanApi/categoryApi.php",
            beforeSend: function() {
              $("#createLoadingIcon").removeClass("d-none");
              $("#createCatBtn").attr("disabled", true);
            },
            data: {
              category: stringData,
              token: sessionStorage.getItem("_auth_token_")
            },
            success: function(res) {
              $("#createCatBtn").removeAttr("disabled");
              $("#createLoadingIcon").addClass("d-none");
              var data = JSON.parse(res);
              $("#Create_categoryAlert").removeClass("d-none");
              $("#Create_categoryAlert").addClass("alert-success");
              document.getElementById("Create_categoryAlert").innerHTML = data.msg;
              setTimeout(function() {
                $("#Create_categoryAlert").addClass("d-none");
                $("#Create_categoryAlert").removeClass("alert-success");
                document.getElementById("Create_categoryAlert").innerHTML = "";
              }, 3000);
              getCategoryList(0, 5)


            },
            error: function(error) {
              $("#createCatBtn").removeAttr("disabled");
              $("#createLoadingIcon").addClass("d-none");
              $("#Create_categoryAlert").removeClass("d-none");
              $("#Create_categoryAlert").addClass("alert-danger");
              document.getElementById("Create_categoryAlert").innerHTML = "Unauthorized User";
              setTimeout(function() {
                $("#Create_categoryAlert").addClass("d-none");
                $("#Create_categoryAlert").removeClass("alert-danger");
                document.getElementById("Create_categoryAlert").innerHTML = "";
              }, 3000);
            }
          })
        });
        // create category code end

        // create category code next or prev start
        $("#next").click(function() {
          var next = $(this).attr("next-page");
          getCategoryList(next, 5);
        });
        $("#prev").click(function() {
          var prev = $(this).attr("prev-page");
          getCategoryList(prev, 5);
        });
        // create category code next or prev end

      }
      // category page coding end

      // brands page coding start

      if (link == "brands.php") {
        getAllCategory();

        // add brands coding start
        $("#add_brand-fild").click(function() {
          var input = document.createElement("INPUT");
          input.className = "form-control brands_input my-2";
          input.placeholder = "Dell";
          $("#brand_fild_area").append(input);
        });
        // add brands coding end


        createBrands();
        fetchAllBrands(nextNum, 5);
        // next prev coding start
        $("#brandnext").click(function() {

          var nextNum = $(this).attr("nextNum");
          fetchAllBrands(nextNum, 5);
        });
        $("#brandprev").click(function() {
          var prevNum = $(this).attr("prevNum");
          fetchAllBrands(prevNum, 5);
        });
        // next prev coding end

        serchBrands();
      }
      // brands page coding end


      // product code start
      if (link == "product.php") {
        getAllBrands();
        createproducts();
        $("#productpicInput[name='front_pic']").change('on', function(e) {
          var input = e.target;
          var file = input.files[0];
          var url = URL.createObjectURL(file);
          var div = input.parentElement;
          $(div).css({
            background: 'url(' + url + ')',
            backgroundSize: '100% 100%'
          });
        });
        $("#productpicInput[name='back_pic']").change('on', function(e) {
          var input = e.target;
          var file = input.files[0];
          var url = URL.createObjectURL(file);
          var div = input.parentElement;
          $(div).css({
            background: 'url(' + url + ')',
            backgroundSize: '100% 100%'
          });
        });
        $("#productpicInput[name='left_pic']").change('on', function(e) {
          var input = e.target;
          var file = input.files[0];
          var url = URL.createObjectURL(file);
          var div = input.parentElement;
          $(div).css({
            background: 'url(' + url + ')',
            backgroundSize: '100% 100%'
          });
        });
        $("#productpicInput[name='right_pic']").change('on', function(e) {
          var input = e.target;
          var file = input.files[0];
          var url = URL.createObjectURL(file);
          var div = input.parentElement;
          $(div).css({
            background: 'url(' + url + ')',
            backgroundSize: '100% 100%'
          });
        });
        $("#productpicInput[name='top_pic']").change('on', function(e) {
          var input = e.target;
          var file = input.files[0];
          var url = URL.createObjectURL(file);
          var div = input.parentElement;
          $(div).css({
            background: 'url(' + url + ')',
            backgroundSize: '100% 100%'
          });
        });

        $("#productpicInput[name='bottom_pic']").change('on', function(e) {
          var input = e.target;
          var file = input.files[0];
          var url = URL.createObjectURL(file);
          var div = input.parentElement;
          $(div).css({
            background: 'url(' + url + ')',
            backgroundSize: '100% 100%'
          });
        });
      }

      // product code end

    }


  })
}


function getCategoryList(startPage, startLimit) {
  var page = startPage;
  var limit = startLimit;
  $.ajax({
    type: "GET",
    url: "../adminApi/commanApi/getCategory.php",
    data: {
      page: page,
      limit: limit,
      token: sessionStorage.getItem("_auth_token_")
    },
    beforeSend: function() {
      $("#catgorylistLoader").removeClass("d-none");
    },
    success: function(res) {
      $("#catgorylistLoader").addClass("d-none");
      var obj = JSON.parse(res);
      var countTotal = obj.total;

      // prev button coding start
      if (page == 0) {
        $("#prev").css({
          'opacity': '0',
          'zIndex': "-2"
        })
      } else {
        $("#prev").css({
          'opacity': '1',
          'zIndex': "1"
        })
        var prevPage = Number(obj.page) - Number(obj.limit);
        $("#prev").attr("prev-page", prevPage);

      }
      // prev button coding end
      var nextPage = Number(obj.page) + Number(obj.limit);
      if (nextPage >= countTotal) {
        $("#next").css({
          'opacity': '1',
          'zIndex': "1"
        })
        $("#next").attr("next-page", 0);
      }

      if (nextPage > 1 && nextPage < countTotal) {
        $("#next").css({
          'opacity': '1',
          'zIndex': "1"
        })
        $("#next").attr("next-page", nextPage);
      }
      document.getElementById("tableList").innerHTML = `
        <tr>
        <th> Category Name</th>
        <th> Create Date</th>
        <th> Action</th>
        </tr>
        `;
      for (var i = 0; i < obj.data.length; i++) {
        var category_name = obj.data[i].category_name;
        var createdAt = obj.data[i].createdAt;
        var id = obj.data[i].id;
        // var time = new time(createdAt);

        var date = new Date(createdAt);
        var month = date.getMonth() + 1;
        var year = date.getFullYear();
        var day = date.getDate();
        if (day < 10) {
          day = '0' + day;
        }
        if (month < 10) {
          month = '0' + month;
        }

        var design = `
        <tr>
        <td>${category_name}</td>
        <td>${day+"/"+month+"/"+year}</td>
        <td>
        <button  dataid="${id}"  dataName="${category_name}" class="btn btn-success rounded-circle category_editBtn"> <i class="fa fa-edit" ></i></button>
        <button dataid="${id}" class="btn btn-danger rounded-circle category_deleteBtn"> <i class="fa fa-trash" ></i></button>
        </td>
        </tr>
        `
        document.getElementById("tableList").innerHTML += design;
      }
      $(".category_deleteBtn").click(function() {
        var reqid = $(this).attr("dataid");
        $("#confirmModal").modal('show');
        $("#deleteYesBtn").click(function() {
          $.ajax({
            type: "POST",
            url: "../adminApi/commanApi/deleteCategoryApi.php",
            data: {
              id: reqid,
              token: sessionStorage.getItem("_auth_token_")
            },
            beforeSend: function() {
              $("#category_notification_msg").html("Please Wait....");
              $("#deleteYesBtn").attr('disabled', true);
            },
            success: function() {
              $("#confirmModal").modal('hide');
              $("#category_notification_msg").html("");
              $("#deleteYesBtn").removeAttr('disabled');
              var toastElList = [].slice.call(document.querySelectorAll('#delete_Category_msg'))
              var toastList = toastElList.map(function(toastEl) {
                return new bootstrap.Toast(toastEl)
              })
              toastList.forEach(toast => toast.show())
              getCategoryList(0, 5)
              $("#delete_cate_innlineMessage").html("Delete Success");
              setTimeout(function() {
                toastList.forEach(toast => toast.hide())
              }, 3000)

            },
            error: function() {

            }
          })
        });
      });

      // category edit code start
      $(".category_editBtn").click(function() {
        var id = $(this).attr("dataid");
        var name = $(this).attr("dataName");
        $("#cat_EditModal").modal('show');
        $("#cate_editInput").val(name);
        $("#edit_catBtn").click(function() {
          $.ajax({
            type: "POST",
            url: "../adminApi/commanApi/editCategoryApi.php",
            data: {
              token: sessionStorage.getItem("_auth_token_"),
              id: id,
              name: $("#cate_editInput").val()

            },
            beforeSend: function() {
              $("#cancelBtn").addClass('d-none');
              $("#edit_catBtn").html('Please Wait');
              $("#edit_catBtn").attr('disabled', true);
            },
            success: function(res) {
              $("#cat_EditModal").modal('hide');
              $("#cancelBtn").removeClass('d-none');
              $("#edit_catBtn").html('Save Changes');
              $("#edit_catBtn").removeAttr('disabled');
              var toastElList = [].slice.call(document.querySelectorAll('#delete_Category_msg'))
              var toastList = toastElList.map(function(toastEl) {
                return new bootstrap.Toast(toastEl)
              })
              toastList.forEach(toast => toast.show())
              getCategoryList(0, 5)
              $("#delete_cate_innlineMessage").html("Edit Saved");
              setTimeout(function() {
                toastList.forEach(toast => toast.hide())
              }, 3000)
            },
            error: function(error) {
              $("#cat_EditModal").modal('hide');
              $("#cancelBtn").removeClass('d-none');
              $("#edit_catBtn").html('Save Changes');
              $("#edit_catBtn").removeAttr('disabled');
              var toastElList = [].slice.call(document.querySelectorAll('#delete_Category_msg'))
              var toastList = toastElList.map(function(toastEl) {
                return new bootstrap.Toast(toastEl)
              })
              toastList.forEach(toast => toast.show())
              getCategoryList(0, 5)
              $("#delete_cate_innlineMessage").html("Update Failed Try After Some Time");
              setTimeout(function() {
                toastList.forEach(toast => toast.hide())
              }, 3000)
            }
          })
        });
      });

      // category edit code end
    },
    error: function(error) {
      $("#catgorylistLoader").addClass("d-none");
      document.getElementById("tableList").innerHTML = `
        <tr>
        <th> Category Name</th>
        <th> Create Date</th>
        <th> Action</th>
        </tr>
        `;
      var design = `<tr align="center">
        <td colspan="3" >No Category Found </td>
        </tr>`
      document.getElementById("tableList").innerHTML += design;
    }
  })

}

function getAllCategory() {
  $.ajax({
    type: "GET",
    url: "../adminApi/commanApi/getAllCategoryApi.php",
    data: {
      token: sessionStorage.getItem("_auth_token_")
    },
    success: function(res) {
      var data = JSON.parse(res);
      $(data.data).each(function(index, data) {
        var id = data.id;
        var cat_name = data.category_name;
        var option = document.createElement("OPTION");
        option.innerHTML = cat_name;
        option.value = id;
        $("#cate_selecttag").append(option);
      })
    }
  })

}

function createBrands() {
  $("#brand_Form").submit(function(e) {
    e.preventDefault();
    var checkId = $("#creatBtnBrand").attr("edit");
    var categoryName = $("#cate_selecttag").val();
    if (categoryName != "Select Category") {
      if (checkId == undefined && checkId != true) {
        // alert("creted")
        var allBrand = [];
        $(".brands_input").each(function(index, brandName) {
          allBrand.push(brandName.value);
        });
        allBrand = JSON.stringify(allBrand);
        $.ajax({
          type: "POST",
          url: "../adminApi/commanApi/createBrandApi.php",
          data: {
            token: sessionStorage.getItem("_auth_token_"),
            brands: allBrand,
            cate_id: categoryName
          },
          beforeSend: function() {
            $("#creatBtnBrand").html("Wait..");
            $("#creatBtnBrand").attr("disabled", true);
          },
          success: function(res) {
            $("#creatBtnBrand").html("Create Brands");
            $("#creatBtnBrand").removeAttr("disabled");
            var toastElList = [].slice.call(document.querySelectorAll('#toastMessage'))
            var toastList = toastElList.map(function(toastEl) {
              return new bootstrap.Toast(toastEl)
            })
            toastList.forEach(toast => toast.show())
            $("#toastHeader").removeClass("bg-danger");
            $("#toastHeader").addClass("bg-success");
            $("#toast_message").html("Brands Created");
            var brand_Form = document.getElementById("brand_Form");
            brand_Form.reset();
            fetchAllBrands(0, 5)
            setTimeout(function() {
              toastList.forEach(toast => toast.hide())
            }, 3000)
          },
          error: function() {
            $("#creatBtnBrand").html("Create Brands");
            $("#creatBtnBrand").removeAttr("disabled");
            var toastElList = [].slice.call(document.querySelectorAll('#toastMessage'))
            var toastList = toastElList.map(function(toastEl) {
              return new bootstrap.Toast(toastEl)
            })
            toastList.forEach(toast => toast.show())
            $("#toastHeader").removeClass("bg-success");
            $("#toastHeader").addClass("bg-danger");
            $("#toast_message").html("Somthing Wrong Try After Some Time!!");
            var brand_Form = document.getElementById("brand_Form");
            brand_Form.reset();
            setTimeout(function() {
              toastList.forEach(toast => toast.hide())
            }, 3000)
          }
        })

      } else {
        var brandid = $("#creatBtnBrand").attr("edit_id");
        var formdata = new FormData(this);
        formdata.append("token", sessionStorage.getItem("_auth_token_"));
        formdata.append("id", brandid);
        var allBrands = document.getElementsByClassName('brands_input');
        for (var i = 0; i < allBrands.length; i++) {
          formdata.append("brand_name[]", allBrands[i].value);
        }
        $.ajax({
          type: "POST",
          url: "../adminApi/commanApi/editBrandApi.php",
          data: formdata,
          processData: false,
          contentType: false,
          success: function(res) {
            console.log(nextNum);
            fetchAllBrands(nextNum, 5);
            $("#creatBtnBrand").removeAttr("edit");
            $("#cate_selecttag").val("Select Category");

          },
          error: function(error) {
            var toastElList = [].slice.call(document.querySelectorAll('#toastMessage'))
            var toastList = toastElList.map(function(toastEl) {
              return new bootstrap.Toast(toastEl)
            })
            toastList.forEach(toast => toast.show())
            $("#toastHeader").removeClass("bg-success");
            $("#toastHeader").addClass("bg-danger");
            $("#toast_message").html("Somthing Wrong Try After Some Time!!");
            setTimeout(function() {
              toastList.forEach(toast => toast.hide())
            }, 3000)
          }
        })




      }
    } else {
      var toastElList = [].slice.call(document.querySelectorAll('#toastMessage'))
      var toastList = toastElList.map(function(toastEl) {
        return new bootstrap.Toast(toastEl)
      })
      toastList.forEach(toast => toast.show())
      $("#toastHeader").removeClass("bg-success");
      $("#toastHeader").addClass("bg-danger");
      $("#toast_message").html("Please Select Category !!");
      setTimeout(function() {
        toastList.forEach(toast => toast.hide())
      }, 3000)
    }
  });
}

function fetchAllBrands(page, limit) {
  $.ajax({
    type: "GET",
    url: "../adminApi/commanApi/getAllBrandsApi.php",
    data: {
      token: sessionStorage.getItem("_auth_token_"),
      page: page,
      limit: limit
    },
    success: function(res) {
      res = JSON.parse(res);
      var data = res.data;
      var page = res.page;
      var limit = res.limit;
      var total = res.total;
      $("#brand_table").html(
        `<tr>
              <th alignt="center"> S.No</th>
              <th alignt="center"> Brand Name</th>
              <th alignt="center"> Category Name</th>
              <th alignt="center"> Action </th>
              </tr>
              `
      );
      $(data).each(function(index, data) {
        var category_name = data.category_name;
        var brand_name = data.brand_name;
        var bId = data.id;
        var stringItem = JSON.stringify(data);
        var design = `
                    <tr>
                      <td align="center">${bId}</td>
                      <td align="center">${brand_name}</td>
                      <td align="center">${category_name}</td>
                      <td align="center">
                      <div class="d-flex justify-content-around align-items-center">
                      <button class="btn btn-primary rounded-circle text-center brandEditbtn" editDetails='${stringItem}'> <i class="fa fa-edit"></i> </button>
                      <button class="btn btn-danger rounded-circle text-center brandDeletbtn" deleteId = "${bId}"> <i class="fa fa-trash"></i> </button>
                      </div>

                      </td>
                    </tr>

                    `;
        $("#brand_table").append(design);
      });


      nextNum = Number(page) + Number(limit);
      if (nextNum < total) {
        $("#brandnext").css({
          opacity: '1',
          zIndex: '1'
        })
        $("#brandnext").attr('nextNum', nextNum);
      }

      if (nextNum > total) {
        $("#brandnext").css({
          opacity: '0',
          zIndex: '-1'
        })

      }


      if (nextNum > Number(limit)) {
        prevNum = Number(page) - Number(limit);
        $("#brandprev").attr("prevNum", prevNum);
        $("#brandprev").css({
          opacity: '1',
          zIndex: '1'
        })
      } else if (nextNum == 0 || nextNum == Number(limit)) {
        prevNum = Number(page) - Number(limit);
        $("#brandprev").css({
          opacity: '0',
          zIndex: '-1'
        })
      }

      brandEditDelete();

      clearSearchBrands();


    },
  })
}


function serchBrands() {
  $("#findbrandInput").on('input', function() {
    var keyword = $(this).val();
    if (keyword != "") {
      $("#brandbuttonBox").removeClass("d-flex");
      $("#brandbuttonBox").addClass("d-none");
      $.ajax({
        type: "GET",
        url: "../adminApi/commanApi/searchBrandApi.php",
        data: {
          token: sessionStorage.getItem("_auth_token_"),
          keyword: keyword
        },
        beforeSend: function() {
          $("#brand_table").html("Please Wait");
        },
        success: function(res) {
          res = JSON.parse(res);
          var data = res.data;
          $("#brand_table").html(
            `<tr>
                <th alignt="center"> S.No</th>
                <th alignt="center"> Brand Name</th>
                <th alignt="center"> Category Name</th>
                <th alignt="center"> Action </th>
                </tr>
                `
          );
          $(data).each(function(index, data) {
            var category_name = data.category_name;
            var brand_name = data.brand_name;
            var bId = data.id;
            var stringItem = JSON.stringify(data);
            var design = `
                      <tr>
                        <td align="center">${bId}</td>
                        <td align="center">${brand_name}</td>
                        <td align="center">${category_name}</td>
                        <td align="center">
                        <div class="d-flex justify-content-around align-items-center">
                        <button class="btn btn-primary rounded-circle text-center brandEditbtn" editDetails='${stringItem}'> <i class="fa fa-edit"></i> </button>
                        <button class="btn btn-danger rounded-circle text-center brandDeletbtn" deleteId = "${bId}"> <i class="fa fa-trash"></i> </button>
                        </div>

                        </td>
                      </tr>

                      `;
            $("#brand_table").append(design);
          });
          brandEditDelete();
        },
        error: function(error) {
          if (error.status == 404) {
            $("#brand_table").html("No Data Available !!");
          };

        }
      })
    } else {
      $("#brand_table").html("Enter Brand Name");
    }


  });
}

// brandseditdelete code start
function brandEditDelete() {
  $(".brandDeletbtn").click(function() {
    var delId = $(this).attr("deleteId");
    $("#deletecnfModal").modal('show');
    var tr = this.parentElement.parentElement.parentElement;

    $("#brand_deleteYesBtn").click(function() {
      $.ajax({
        type: "POST",
        url: "../adminApi/commanApi/deleteBrandsApi.php",
        data: {
          token: sessionStorage.getItem("_auth_token_"),
          id: delId
        },
        beforeSend: function() {
          $("#deleteRes").html("Please Wait....");
          $("#brand_deleteYesBtn").attr("disabled", true);
        },
        success: function(res) {
          $("#deletecnfModal").modal('hide');
          $("#deleteRes").html("Yes");

          $("#brand_deleteYesBtn").removeAttr("disabled");

          var toastElList = [].slice.call(document.querySelectorAll('#toastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show())
          $("#toastHeader").removeClass("bg-danger");
          $("#toastHeader").addClass("bg-success");
          $("#toast_message").html("Brands Delete Success");

          tr.remove();

          setTimeout(function() {
            toastList.forEach(toast => toast.hide())
          }, 3000)

        },
        error: function() {
          $("#deletecnfModal").modal('hide');
          $("#deleteRes").html("Yes");

          $("#brand_deleteYesBtn").removeAttr("disabled");
          var toastElList = [].slice.call(document.querySelectorAll('#toastMessage'))
          var toastList = toastElList.map(function(toastEl) {
            return new bootstrap.Toast(toastEl)
          })
          toastList.forEach(toast => toast.show())
          $("#toastHeader").removeClass("bg-success");
          $("#toastHeader").addClass("bg-danger");
          $("#toast_message").html("Somthing Wrong Try After Some Time!!");
          setTimeout(function() {
            toastList.forEach(toast => toast.hide())
          }, 3000)
        }
      })
    });
  });

  $(".brandEditbtn").click(function() {
    var editData = $(this).attr("editdetails");
    var editData = JSON.parse(editData);
    var brandid = editData.id;
    var brandname = editData.brand_name;
    var catid = editData.category_id;
    $("#cate_selecttag").val(catid);
    $(".brands_input").val(brandname);
    $("#creatBtnBrand").attr("edit_id", brandid);
    $("#creatBtnBrand").attr("edit", true);
  })
}

// brandseditdelete code end

function clearSearchBrands() {
  $(".brandSerchClear").click(function() {
    $("#findbrandInput").val("");
    fetchAllBrands(0, 5);
    $("#brandbuttonBox").removeClass("d-none");
    $("#brandbuttonBox").addClass("d-flex");
  });
}

function getAllBrands() {
  $.ajax({
    type: "GET",
    url: "../adminApi/commanApi/getBrandsApi.php",
    data: {
      token: sessionStorage.getItem("_auth_token_")
    },
    success: function(res) {
      var data = JSON.parse(res).data;
      $(data).each(function(index, item) {
        var option = document.createElement("OPTION");
        option.value = item.id;
        option.innerHTML = item.brand_name;
        $("#s_brands").append(option);
      });

    }
  })

}

function createproducts() {
  $("#create_productForm").submit(function(e) {
    e.preventDefault();

    var form = new FormData(this);
    form.append("token", sessionStorage.getItem("_auth_token_"));
    $("#productSubmit_Progress div").css({
      'width': "0%"
    });
    $.ajax({
      type: "POST",
      url: "../adminApi/commanApi/createProductApi.php",
      data: form,
      processData: false,
      contentType: false,
      cache: false,
      xhr: function() {
        var xml = new XMLHttpRequest;
        xml.onprogress = function(e) {
          var load = Number(e.loaded);
          var total = Number(e.total);
          var per = (load * 100) / total;
          $("#productSubmit_Progress").removeClass("d-none");
          $("#productSubmit_Progress div").css({
            'width': per + "%"
          });
          $("#productSubmit_Progress div").html(per);
          if (per > 99) {
            $("#productSubmit_Progress").addClass("d-none");
          }
        }
        return xml;
      },
      beforeSend: function() {
        $("#createprductBtn").html("Please Wait..");
        $("#createprductBtn").attr("disabled", true);
      },
      success: function(res) {
        $("#createprductBtn").html("Create Product ");
        $("#createprductBtn").removeAttr("disabled");


        $(".picbox").each(function(e) {
          var div = this;
          $(div).css({
            'background': "url()"
          })
        });
        var toastElList = [].slice.call(document.querySelectorAll('#producttoastMessage'))
        var toastList = toastElList.map(function(toastEl) {
          return new bootstrap.Toast(toastEl)
        })
        toastList.forEach(toast => toast.show())
        $("#producttoastHeader").removeClass("bg-danger");
        $("#producttoastHeader").addClass("bg-success");
        $("#producttoast_message").html("Product Created");
        var productCreateForm = document.getElementById("create_productForm");
        productCreateForm.reset();

        setTimeout(function() {
          toastList.forEach(toast => toast.hide())
        }, 3000)
      },
      error: function() {
        $("#createprductBtn").html("Create Product ");
        $("#createprductBtn").removeAttr("disabled");
        var toastElList = [].slice.call(document.querySelectorAll('#producttoastMessage'))
        var toastList = toastElList.map(function(toastEl) {
          return new bootstrap.Toast(toastEl)
        })
        toastList.forEach(toast => toast.show())
        $("#producttoastHeader").removeClass("bg-success");
        $("#producttoastHeader").addClass("bg-danger");
        $("#producttoast_message").html("Somthing Wrong Try After Some Time");
        var productCreateForm = document.getElementById("create_productForm");
        
        setTimeout(function() {
          toastList.forEach(toast => toast.hide())
        }, 3000)


      }
    });
  })
}


// set delevery area coding start

$(document).ready(function () {

  $.ajax({
    type:"GET",
    url:"http://localhost/php/project/eCommarce/adminApi/commanApi/getcountry.php",
    data:{
      token:sessionStorage.getItem("_auth_token_")
    },
    success:function (res) {
    var data =   JSON.parse(res);
    data = data.data;

      for (var i = 0; i < data.length; i++) {
        var name = data[i].name;
        var countryid = data[i].id;
        var design = `
        <option countryid="${countryid}" value="${name}">${name}</option>`;
        $("#counryArea").append(design);
      }
    },
    error:function (error) {
      console.log(error);
    }
  })

  $("#counryArea").on('change',function () {
    var selectcountry = $(this).val();
    $("#counryArea option").each(function () {
      var options = $(this).html().trim();
      if (selectcountry==options) {
        var cid = $(this).attr('countryid');
        $.ajax({
          type:"GET",
          url:"http://localhost/php/project/eCommarce/adminApi/commanApi/getStateApi.php",
          data:{
            cid:cid,
            token:sessionStorage.getItem("_auth_token_")
          },
          beforeSend:function () {

          },
          success:function (res) {
          var data =   JSON.parse(res);
          data = data.data;

            for (var i = 0; i < data.length; i++) {
              var statename = data[i].name;
              var stateid = data[i].id;
              var design = `
              <option stateid="${stateid}" value="${statename}">${statename}</option>`;
              $("#statearea").append(design);
            }
          },
          error:function (error) {
            console.log(error);
          }
        })
      }
    });
  })

  $("#statearea").on('change',function () {
    var selectstate = $(this).val();
    $("#statearea option").each(function () {
      var selectoption = $(this).html().trim();
      if (selectstate==selectoption) {
        var stateid = $(this).attr('stateid');
        $.ajax({
          type:"GET",
          url:"http://localhost/php/project/eCommarce/adminApi/commanApi/getCityApi.php",
          data:{
            stateid:stateid,
            token:sessionStorage.getItem("_auth_token_")
          },
          beforeSend:function () {

          },
          success:function (res) {
          var data =   JSON.parse(res);
          data = data.data;

            for (var i = 0; i < data.length; i++) {
              var cityname = data[i].name;
              var cityid = data[i].id;
              var design = `
              <option cityid="${cityid}" value="${cityname}">${cityname}</option>`;
              $("#cityarea").append(design);
            }
          },
          error:function (error) {
            console.log(error);
          }
        })
      }
    });
  })

  $("#cityarea").on('change',function () {
    var selectcity = $(this).val();
    $("#cityarea option").each(function () {
      var selectoption = $(this).html().trim();
      if (selectcity==selectoption) {
        var cityname = $(this).val();
        $.ajax({
          type:"GET",
          url:"https://api.postalpincode.in/postoffice/"+cityname,

          beforeSend:function () {

          },
          success:function (res) {
            var postoffice = res[0].PostOffice;
            console.log(postoffice);
            $("#pincodeArea").html("");
            for (var i = 0; i < postoffice.length; i++) {
              var pincode = postoffice[i].Pincode;
              var design = `

              <option value="${postoffice[i].Pincode}">${pincode}</option>`;

              $("#pincodeArea").append(design);
            }
          },error:function (error) {
            console.log(error);
          }
        })
      }
    });
  })

$("#deleveryform").submit(function (event) {
 event.preventDefault();
 var form = this;
 var formData = new FormData(form);
 formData.append("token",sessionStorage.getItem("_auth_token_"));
 $.ajax({
   type:"POST",
   url:"http://localhost/php/project/eCommarce/adminApi/commanApi/createDeleveryAreaApi.php",
   data:formData,
   contentType:false,
   processData:false,
   cache:false,
   beforeSend:function () {
     $("#delverysubmitbtn").addClass('d-none');
     $("#delveryLoadingbtn").removeClass('d-none');
   },
   success:function (res) {
     $("#delverysubmitbtn").removeClass('d-none');
     $("#delveryLoadingbtn").addClass('d-none');


     var toastElList = [].slice.call(document.querySelectorAll('#deliverytoastMessage'))
     var toastList = toastElList.map(function(toastEl) {
       return new bootstrap.Toast(toastEl)
     })
     toastList.forEach(toast => toast.show())
     $("#deliverytoastHeader").removeClass("bg-danger");
     $("#deliverytoastHeader").addClass("bg-success");
     $("#deliverytoast_message").html("Delevery Area Created");
     var deleveryform = document.getElementById('deleveryform');
     deleveryform.reset();
     setTimeout(function() {
       toastList.forEach(toast => toast.hide())
     }, 3000);
   },
   error:function (eror) {
     $("#delverysubmitbtn").removeClass('d-none');
     $("#delveryLoadingbtn").addClass('d-none');
     var toastElList = [].slice.call(document.querySelectorAll('#deliverytoastMessage'))
     var toastList = toastElList.map(function(toastEl) {
       return new bootstrap.Toast(toastEl)
     })
     toastList.forEach(toast => toast.show())
     $("#deliverytoastHeader").removeClass("bg-success");
     $("#deliverytoastHeader").addClass("bg-danger");
     if (eror.status==501) {
       $("#deliverytoast_message").html("This Delevery Already Created. !!");
     }
     if (eror.status==500) {
        $("#deliverytoast_message").html("Internal Server Error ! try after some time.");
     }




     setTimeout(function() {
       toastList.forEach(toast => toast.hide())
     }, 3000)

   }
 });

});



});

//set delevery area coding end
