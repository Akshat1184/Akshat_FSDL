
<?php include 'db.php'; ?>

<!DOCTYPE html>
<html>
<body>

<h2>Student Records</h2>

<table border="1" cellpadding="10">
<tr>
    <th>ID</th>
    <th>Name</th>
    <th>Roll No</th>
    <th>Contact</th>
    <th>Actions</th>
</tr>

<?php
$result = $conn->query("SELECT * FROM students");

while($row = $result->fetch_assoc()) {
    echo "<tr>
    <td>{$row['id']}</td>
    <td>{$row['first_name']} {$row['last_name']}</td>
    <td>{$row['roll_no']}</td>
    <td>{$row['contact']}</td>
    <td>
        <a href='delete.php?id={$row['id']}'>Delete</a> |
        <a href='update.php?id={$row['id']}'>Update</a>
    </td>
    </tr>";
}
?>

</table>

<br>
<a href="index.php">Back to Form</a>

</body>
</html>