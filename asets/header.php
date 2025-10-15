<nav class="navbar navbar-expand-sm bg-dark navbar-dark p-2" style=" height:70px;">
  <a href="http://localhost/php/project/eCommarce/index.php" class="navbar-brand rounded-circle overflow-hidden" id="brandIcon"></a>
  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu"> <span class="navbar-toggler-icon"> </span></button>
  <div class="collapse navbar-collapse" id="menu">
    <ul class="navbar-nav" id="MenuBox">

    </ul>
  </div>
  <div class="btn btn-group ms-auto">
    <button class="btn btn-light rounded-0" style="position:relative;" >
      <a href="http://localhost/php/project/eCommarce/webpages/carts.php">
    <i class="fa fa-shopping-cart"></i>
      <div id="cartNumber" class="d-flex justify-content-center align-items-center text-white d-none" style="width:20px;height:20px; border-radius:50%; background:red;position:absolute;top:-5px;right:-5px;z-index:2;">
          <small id="cart_count"></small>
      </div>
      </a>
    </button>
<button class="btn btn-light rounded-0" >
<i class="fa fa-twitter"></i>
</button>
<button class="btn btn-light rounded-0" >
<i class="fa fa-facebook"></i>
</button>
<button class="btn btn-light rounded-0" >
 <div class="dropdown" >
   <i class="fa fa-user" data-bs-toggle="dropdown" aria-expanded="false"></i>
   <ul class="dropdown-menu" aria-labelledy="dropdownMenuLink" style="left:-130px;top:30px;" id="logoutBox">
     <li id="logintxt" class="text-center"> <a href="http://localhost/php/project/eCommarce/webpages/login.php" class="dropdown-item"> <i class="fa fa-sign-out"></i> <span ></span> </a> </li>
     <li id="registerTxt"> <a id="regiterBtn" href="http://localhost/php/project/eCommarce/webpages/register.php" class="dropdown-item"> <i class="fa fa-sign-in"></i> Ragistration </a> </li>
     <li id="logoutTxt" class="d-none"> <a  href="#" class="dropdown-item"> <i class="fa fa-sign-out"></i> Logout </a> </li>
   </ul>
 </div>
</button>
  </div>

</nav>
