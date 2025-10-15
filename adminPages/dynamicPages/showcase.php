<?php
echo '
<div class="row">
  <div class="col-md-4 bg-white p-2">
    <form id="showcase_submitform">
        <div class="form-group mb-2">
            <label for="">Titel</label>
            <input type="text" class="form-control"  id="showcase_title"/>
        </div>
        <div class=" mb-2">
          <label for="">Subtitel</label>
          <textarea id="showcase_subtitle" name="name" rows="8" class="form-control"></textarea>
        </div>
        <div class="mb-2">
          <label for="">Upload Images</label>
          <input type="file" class="form-control" id="showcase_img">
        </div>
        <div class="mb-2">
          <label for="">Button Details</label>
          <div class="btn-group mb-2">
            <button type="button" class="btn btn-dark rounded-0">
                <input type="url" id="showcase_btnUrl" class="form-control" placeholder="https://www.example.com"/>
            </button>
            <button type="button" class="btn btn-dark rounded-0">
                <input type="text" id="showcase_BtnName" class="form-control" placeholder="Button Name">
            </button>
            <button type="button" class="btn btn-dark rounded-0">
                <input type="color" id="showcase_btn_color" placeholder="Start">
            </button>
          </div>
          <div class="btn-group mb-2">
            <button type="button" class="btn btn-dark rounded-0">
                <label for="">Button-Size</label>
            </button>
            <!-- <button type="button" class="btn btn-dark rounded-0">
                <input id="showcase_btn_size" type="text" class="form-control"placeholder="Start">
            </button> -->
            <button type="button" class="btn btn-dark rounded-0">
              <select class="form-select" name="">
                <option value="80px">Small</option>
                <option value="120px">Medium</option>
                <option value="160px">Large</option>
              </select>

            </button>
            <button type="button" class="btn btn-dark rounded-0">
                <button type="button" class="btn btn-danger" id="showcase_addBtn">Add</button>
            </button>





          </div>




        </div>

        <button type="submit" name="button" class="btn btn-primary">Create</button>
          <button type="button" id="preview_btn" name="button" class="btn btn-primary">Preview</button>
    </form>


  </div>
  <div class="col-md-1">

  </div>
  <div class="col-md-7 bg-white p-2 position-relative">
    <div id="showcase_img_preview" class="d-flex justify-content-start  align-items-start">
      <h1 class="shocase_txt shocase_title">Titel</h1>
      <h1 class="shocase_txt shocase_subtitle">Subtitel</h1>
        <div class="shocase_txt showcase_btnPreview_area">

        </div>
      <img id="showcase_img_tag">
    </div>
    <div class="formating d-flex justify-content-around align-items-center" style="position:absolute; bottom:0px;left:0px;">

      <button class="btn btn-light rounded-0 p-2">
        <input type="color" id="showcase_txt_color"/>
      </button>
      <div class="btn-group">
        <button class="btn btn-light rounded-0 p-2">
          <label>Font Size</label>
        </button>

        <button class="btn btn-light rounded-0 p-2">
        <input type="range" min="5" max="50" id="showcase_txt_size">
        </button>
      </div>
      <div class="btn-group">
        <div class="dropdown">
          <button class="btn btn-light rounded-0 dropdown-toggle"
          data-bs-toggle="dropdown"> Align
        <ul class="dropdown-menu">
          <li class="shocase_align" align_position="H" align_style="flex-start"><a href="#" class="dropdown-item">Left </a> </li>
          <li class="shocase_align" align_position="H" align_style="flex-end"><a href="#" class="dropdown-item">Right </a> </li>
          <li class="shocase_align" align_position="H" align_style="center"><a href="#" class="dropdown-item">Center </a> </li>
          <li class="shocase_align" align_position="V" align_style="flex-start"><a href="#" class="dropdown-item">Top </a> </li>
          <li class="shocase_align" align_position="V" align_style="flex-end"><a href="#" class="dropdown-item">Bottom </a> </li>
          <li class="shocase_align" align_position="V" align_style="center"><a href="#" class="dropdown-item">VCenter </a> </li>
        </ul>

        </button>

        </div>
      </div>
    </div>
  </div>
</div>

<!-- toast coding start -->
<div class="toast  animate__animated animate__slideInRight" id="showcasetoastMessage" style="position:fixed;top:10px; right:10px;">
  <div class="toast-header text-white" id="showcasetoastHeader">
    <strong class="me-auto">Showcase Notification</strong>
    <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
  </div>
  <div class="toast-body">
    <p id="showcasetoast_message"></p>
  </div>
</div>

<!-- toast coding end -->
<script type="text/javascript" src="../js/showcase.js?time=<?php echo time(); ?>"></script>

';


 ?>
