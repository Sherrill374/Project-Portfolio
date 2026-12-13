
// Prompt the user for their name
var userName = prompt("Please enter your name:");

if (userName) {
    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + userName + "!";
}

// Determine the number of listed projects
var projectCount =
    document.querySelectorAll("#projects tbody tr").length;

// Display featured content using conditional logic
if (projectCount < 3) {
    document.getElementById("universityResources").style.display = "block";
    document.getElementById("personalProjects").style.display = "block";
}
else {
    document.getElementById("universityResources").style.display = "none";
    document.getElementById("personalProjects").style.display = "block";
}

// Create an array of skills
var skills = ["HTML", "CSS", "JavaScript", "Python", "SQL"];

// Display skills using a loop
var skillsList = document.getElementById("skillsList");

for (var i = 0; i < skills.length; i++) {
    skillsList.innerHTML += "<li>" + skills[i] + "</li>";
}

// Activate and deactivate dark mode
document.getElementById("darkMode").addEventListener("change", function() {
    document.body.classList.toggle("darkMode");
});

// Display confirmation when the submit button is clicked
document.getElementById("submitBtn").addEventListener("click", function(event) {
    event.preventDefault();

    var senderName = document.getElementById("senderName").value;

    if (senderName === "") {
        alert("Please enter your name.");
    }
    else {
        alert("Thank you, " + senderName + ", your message has been sent!");
    }
});
