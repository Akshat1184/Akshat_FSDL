function validateForm() {
  let username = document.getElementById("username").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let msg = document.getElementById("msg");

  msg.innerHTML = "";

  if (username === "" || email === "" || phone === "" || password === "" || confirmPassword === "") {
    msg.innerHTML = "All fields are mandatory!";
    msg.style.color = "red";
    return false;
  }

  let phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone)) {
    msg.innerHTML = "Phone number must be 10 digits!";
    msg.style.color = "red";
    return false;
  }

  let emailRegex = /^[a-zA-Z]+@[a-zA-Z]{3}\.[a-zA-Z]{2,3}$/;
  if (!emailRegex.test(email)) {
    msg.innerHTML = "Invalid Email format!";
    msg.style.color = "red";
    return false;
  }

  let passRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[&$#@]).{7,}$/;
  if (!passRegex.test(password)) {
    msg.innerHTML = "Password must be 7 chars, 1 capital, 1 digit, 1 special (&,$,#,@)";
    msg.style.color = "red";
    return false;
  }

  if (password !== confirmPassword) {
    msg.innerHTML = "Passwords do not match!";
    msg.style.color = "red";
    return false;
  }

  msg.style.color = "lightgreen";
  msg.innerHTML = "Registration Successful!";
  return false;
}

let newText = document.createTextNode("  Welcome Student!");
document.getElementById("title").appendChild(newText);

$(document).ready(function () {
  $("#submitBtn").click(function () {
    $("#submitBtn").text("Submitting...");
  });

  $("#submitBtn").attr("title", "Click to submit");

  $("#regForm").on("submit", function () {
    let uname = $("#username").val();
    console.log("Username via jQuery:", uname);
  });
});
