<?php
echo '<div class="container bg-white p-5">
      <h3>Create Product</h3>
    <form id="create_productForm">
      <div class="row mb-2">
        <div class="col-md-4">
          <label for="">Product Titel</label>
          <input name="product_name" class="form-control" required/>
        </div>
        <div class="col-md-4"></div>

        <div class="col-md-4">
          <label for="">Selct Brands</label>
          <select class="form-select" id="s_brands" name="brandId" required>
            <option value="Select Brands">Select Brands</option>
          </select>
        </div>
      </div>

      <div class="row mb-2">
        <div class="col-md-12">
          <label for="">Product Description</label>
          <textarea required name="product_desc" class="form-control" rows="10" cols="80"></textarea>
        </div>
      </div>
      <div class="row mb-2">
        <div class="col-md-4">
          <label for="">Product Price</label>
          <input required type="number" name="product_price" class="form-control">
        </div>
        <div class="col-md-4">

        </div>
        <div class="col-md-4">
          <label  for="">Product Quantity</label>
          <input required type="number" name="product_qnt" class="form-control">
        </div>
      </div>

      <div class="row">
        <div class="col-md-2">
          <label for=""> Front Pic</label>
          <div id="product_pic_box" class="picbox">
            <i class=" fa fa-camera" id="product_pic_icon"></i>
            <input name="front_pic" type="file" id="productpicInput" required/>
          </div>
        </div>

        <div class="col-md-2">
          <label for=""> Back Pic</label>
          <div id="product_pic_box" class="picbox">
            <i class=" fa fa-camera" id="product_pic_icon"></i>
            <input name="back_pic" type="file" id="productpicInput" required/>
          </div>
        </div>


        <div class="col-md-2">
          <label for=""> Left Pic</label>
          <div id="product_pic_box" class="picbox">
            <i class=" fa fa-camera" id="product_pic_icon"></i>
            <input name="left_pic" type="file" id="productpicInput" required/>
          </div>
        </div>


        <div class="col-md-2">
          <label for=""> Right Pic</label>
          <div id="product_pic_box" class="picbox">
            <i class=" fa fa-camera" id="product_pic_icon"></i>
            <input name="right_pic" type="file" id="productpicInput" required/>
          </div>
        </div>


        <div class="col-md-2">
          <label for=""> Top Pic</label>
          <div id="product_pic_box" class="picbox">
            <i class=" fa fa-camera" id="product_pic_icon"></i>
            <input name="top_pic" type="file" id="productpicInput" required/>
          </div>
        </div>

        <div class="col-md-2">
          <label for=""> Bottom Pic</label>
          <div id="product_pic_box" class="picbox">
            <i class=" fa fa-camera" id="product_pic_icon"></i>
            <input name="bottom_pic" type="file" id="productpicInput" required/>
          </div>
        </div>

      </div>

      <div class="progress mt-3 rounded-0 d-none" id="productSubmit_Progress" style="height:10px;">
      <div class="progress-bar progress-bar-striped" style="height:100%;" ></div>

      </div>

      <div class="mt-3 text-center p-2 ">
        <button type="submit" class="btn btn-primary w-75" id="createprductBtn">Create Product </button>
      </div>

    </form>
    </div>


    <div class="toast  animate__animated animate__slideInRight" id="producttoastMessage" style="position:fixed;top:10px; right:10px;">
        <div class="toast-header text-white" id="producttoastHeader">
          <strong class="me-auto">Product Notification</strong>
          <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
        </div>
        <div class="toast-body">
          <p id="producttoast_message"></p>
        </div>
      </div>
    </div>






    '




    ;

 ?>
