<?php
include 'db.php';

$id = $_POST['id'];
$fname = $_POST['first_name'];
$lname = $_POST['last_name'];
$contact = $_POST['contact'];

$conn->query("UPDATE students 
              SET first_name='$fname', last_name='$lname', contact='$contact' 
              WHERE id=$id");

header("Location: view.php");
?>