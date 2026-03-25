document.getElementById("feedbackForm").addEventListener("submit", function(e){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let mobile = document.getElementById("mobile").value;
let department = document.getElementById("department").value;
let feedback = document.getElementById("feedback").value;
let gender = document.querySelector('input[name="gender"]:checked');

let error = "";

if(name=="")
error+="Name required\n";

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern))
error+="Invalid email\n";

if(isNaN(mobile) || mobile.length!=10)
error+="Invalid mobile number\n";

if(!gender)
error+="Select gender\n";

if(department=="")
error+="Select department\n";

if(feedback.split(" ").length < 10)
error+="Feedback must be at least 10 words\n";

if(error!=""){
document.getElementById("error").innerText=error;
e.preventDefault();
}
else{
alert("Form submitted successfully");
}

});