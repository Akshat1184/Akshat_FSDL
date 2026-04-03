<?php
include 'db.php';

$fname = $_POST['first_name'];
$lname = $_POST['last_name'];
$roll = $_POST['roll_no'];
$pass = $_POST['password'];
$cpass = $_POST['confirm_password'];
$contact = $_POST['contact'];

if ($pass != $cpass) {
    die("Passwords do not match");
}

$hashed = password_hash($pass, PASSWORD_DEFAULT);

$sql = "INSERT INTO students (first_name, last_name, roll_no, password, contact)
        VALUES ('$fname','$lname','$roll','$hashed','$contact')";

if ($conn->query($sql) === TRUE) {
    echo "Record inserted successfully<br><a href='index.php'>Go Back</a>";
} else {
    echo "Error: " . $conn->error;
}
?>