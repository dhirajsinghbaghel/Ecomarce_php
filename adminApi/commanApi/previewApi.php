<?php
  // $title = $_POST['title'];
  // $subtitle = $_POST['subtitle'];
  $file = $_FILES['photo'];
  $binary = file_get_contents($file['tmp_name']);
  $link = "data:image/png;base64,".base64_encode($binary);
  $allData = $_POST['allData'];
?>

<!DOCTYPE html>
<html lang="en" dir="ltr">
  <head>
    <meta charset="utf-8">
    <title></title>
  </head>
  <body>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">
    <script src="https://code.jquery.com/jquery-3.7.1.js" integrity="sha256-eKhayi8LEQwp4NKxN+CfCh+3qOVUtJn3QNZ0TciWLP4=" crossorigin="anonymous"></script>
    <link  rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>


    <div class="carousel-item active">
      <img src="<?php echo $link; ?>" alt="img" class="d-block w-100">
      <div class="carousel-caption" style="top:0px;">
         <?php echo $allData; ?>
      </div>
    </div>
  </body>
</html>
