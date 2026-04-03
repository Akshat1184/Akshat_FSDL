<!DOCTYPE html>
<html>
<head>
    <title>Student Registration</title>
</head>
<body>

<h2>Student Registration</h2>

<form action="insert.php" method="POST">
    First Name: <input type="text" name="first_name" required><br><br>
    Last Name: <input type="text" name="last_name" required><br><br>
    Roll No: <input type="text" name="roll_no" required><br><br>
    Password: <input type="password" name="password" required><br><br>
    Confirm Password: <input type="password" name="confirm_password" required><br><br>
    Contact: <input type="text" name="contact" required><br><br>

    <input type="submit" value="Register">
</form>

<br>
<a href="view.php">View Students</a>

</body>
</html>