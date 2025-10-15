<?php
echo '
<div class="row">
  <div class="col-md-2"></div>
  <div class="col-md-8">
    <div class="bg-white p-4">
      <form id="CreateBranding">
      <h3 class="w-100"><span class="text-start w-25" id="workText">Create Branding</span> <span class="text-end w-25" id="editIcon" style="cursor:pointer;float:right;"> <i class="fa fa-edit" id="brandEditIcon"></i> </span></h3>
      <div class="form-group mb-2">
        <label for="">Brand Name</label>
        <input required type="text" name="brand_name" id="brand_name" class="form-control"/>
      </div>
      <div class="form-group mb-2">
        <label for="">Brand logo</label>
        <input required type="file" name="brand_logo" id="brand_logo" class="form-control"/>
      </div>
      <div class="form-group mb-2">
        <label for="">Domain Name</label>
        <input required type="text" name="domain_name" id="domain_name" class="form-control"/>
      </div>
      <div class="form-group mb-2">
        <label for="">Damain Email</label>
        <input required type="text" name="domain_email" id="domain_email" class="form-control"/>
      </div>
      <div class="form-group mb-2">
        <label for="">Social Handle</label>
        <input required type="text" name="facebook_url" id="facebook_url" class="form-control mb-2" placeholder="Facebook"/>
        <input required type="text"  name="twitter_url" id="twitter_url" class="form-control mb-2" placeholder="Instagram"/>
      </div>
      <div class="from-group mb-2">
        <label for="">Terms & Condition <span>0</span>/5000 </label>
        <textarea required id="terms"  name="terms" rows="15" class="form-control"></textarea required>
      </div>
      <div class="from-group mb-2">
        <label for="">Privacy & Policy <span>0</span>/5000 </label>
        <textarea required  id="privacy" name="privacy" rows="15" class="form-control"></textarea required>
      </div>
      <div class="from-group mb-2">
        <label for="">Cookies & Policy <span>0</span>/5000 </label>
        <textarea required  id="cookies" name="cookies" rows="15" class="form-control"></textarea required>
      </div>
      <div class="from-group mb-2">
        <label for="">About us <span>0</span>/5000 </label>
        <textarea required  id="about_us" name="about_us" rows="15" class="form-control"></textarea required>
      </div>
      <button class="btn btn-primary text-white" id="brandding_btn"> Creat Branding</button>

    </form>
    </div>
  </div>
  <div class="col-md-2"></div>
</div>


<div class="toast  animate__animated animate__slideInRight" id="BrandingtoastMessage" style="position:fixed;top:10px; right:10px;">
    <div class="toast-header text-white" id="BrandingtoastHeader">
      <strong class="me-auto">Branding Notification</strong>
      <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
    </div>
    <div class="toast-body">
      <p id="Brandingtoast_message"></p>
    </div>
  </div>
</div>






<script type="text/javascript" src="../js/branding.js?time=<?php echo time(); ?>"></script>

';



 ?>
