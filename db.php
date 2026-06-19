<?php

$conn = new mysqli(
"localhost",
"root",
"",
"synergy_db"
);

if($conn->connect_error){

die("Connection Failed");

}

?>