// ================= LOGIN SYSTEM =================

document
.getElementById("login-btn")
.addEventListener("click", function(){


// Get input values

const username =
document.getElementById("username").value

const password =
document.getElementById("password").value



// Check credentials

if(username==="admin" && password==="admin123"){

// Redirect to dashboard

window.location.href="dashboard.html"

}

else{

alert("Invalid Username or Password")

}

})