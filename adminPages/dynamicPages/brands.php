<?php
echo '<div class="row">
  <div class="col-md-4">
    <div class="bg-white p-2">
      <h3 class="text-start">Creat Brands</h3>
      <form id="brand_Form" >
      <div class="">
        <label for="">Select Category</label>
        <select name="categoryid" class="form-select" id="cate_selecttag">
          <option>Select Category</option>
        </select>
      </div>
      <div class=" mb-2">
        <label for="">Brand Name</label>
        <input type="text" placeholder="Dell" class="form-control brands_input" />
      </div>
      <div id="brand_fild_area" class="mb-2">

      </div>
      <button type="button"class="btn btn-danger rounded-0" id="add_brand-fild">Add Fild </button>
      <button type="submit"class="btn btn-primary rounded-0" id="creatBtnBrand">Creat Brands</button>
      </form>
    </div>

  </div>
  <div class="col-md-2">

  </div>
  <div class="col-md-6 p-2 bg-white">
  <div class="d-flex justify-content-between mb-2">
    <h4 class="text-center w-25">All Brands</h4>
    <input class="form-control w-50" id="findbrandInput" placeholder="Type Brand Name to search.."/>
    <button class="btn btn-danger rounded-0 w-25 brandSerchClear"  >Clear</button>
  </div>

    <table class="table table-bordered text-center" id="brand_table">
      <tr>
      <th alignt="center"> S.No</th>
      <th alignt="center"> Brand Name</th>
      <th alignt="center"> Category Name</th>
      <th alignt="center"> Action </th>
      </tr>
    </table>
    <div id="brandbuttonBox" class="col-md-12 d-flex justify-content-between " style="height:50px;">
    <button id="brandprev"> <i class="fa fa-chevron-left"></i> </button>
    <button id="brandnext" next-page="1"> <i class="fa fa-chevron-right"></i> </button>
    </div>
  </div>
</div>

<div class="toast animate__animated animate__slideInRight" id="toastMessage" style="position:fixed;top:10px; right:10px;">
    <div class="toast-header text-white" id="toastHeader">
      <strong class="me-auto">Brands Notification</strong>
      <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
    </div>
    <div class="toast-body">
      <p id="toast_message"></p>
    </div>
  </div>
</div>


<div class="modal" tabindex="-1" id="deletecnfModal">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Brands Notification</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <p id="deleteRes">Are You Sure Delete Brands ?</p>
      </div>
      <div class="modal-footer">
      <button type="button" class="btn btn-primary" id="brand_deleteYesBtn">Yes</button>
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>

      </div>
    </div>
  </div>
</div>

';



 ?>
