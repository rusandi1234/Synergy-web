<?php

include "db.php";

$studentId =
$_POST['studentId'];

$name =
$_POST['name'];

$degree =
$_POST['degree'];

$skill =
$_POST['skill'];

$skillLevel =
$_POST['skillLevel'];

$evidence =
$_POST['evidence'];

$availability =
$_POST['availability'];

$role =
$_POST['role'];

$sql = "
INSERT INTO students
(
studentId,
name,
degree,
skill,
skillLevel,
evidence,
availability,
role
)

VALUES
(
'$studentId',
'$name',
'$degree',
'$skill',
'$skillLevel',
'$evidence',
'$availability',
'$role'
)
";

if($conn->query($sql)){

echo "success";

}else{

echo "error";

}

?>