<?php

require("../../api/db.php");

$allcolumn = ["top_left", "bottom_left", "center", "top_right", "bottom_right"];
$alldata = [];

foreach ($allcolumn as $direction) {
    $sqlCode = "SELECT * FROM trendingshowcase WHERE direction='$direction'";
    $res = $db->query($sqlCode);

    while ($data = $res->fetch_assoc()) {
        $label = $data['label'];
        $img = "data:image/png;base64," . base64_encode($data['img']);
        $dir = $data['direction'];

        $obj = array(
            'label' => $label,
            'pic' => $img,
            'direction' => $dir
        );

        array_push($alldata, $obj);
    }
}

if (count($alldata) > 0) {
    http_response_code(200);
    echo json_encode([
        "isdataFound" => true,
        "data" => $alldata
    ]);
} else {
    http_response_code(404);
    echo json_encode([
        "isdataFound" => false,
        "msg" => "Data Not Found !!"
    ]);
}

?>
