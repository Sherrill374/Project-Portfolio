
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

// Dynamically create a paragraph for the About section
var newParagraph = document.createElement("p");

newParagraph.textContent =
    "I am currently developing my JavaScript skills through interactive web projects.";

document.getElementById("about").appendChild(newParagraph);

// Modify two existing elements
document.getElementById("projectHeading").textContent =
    "My Projects";

document.getElementById("welcomeMessage").style.textAlign =
    "center";

// Display a timed confirmation message
document.getElementById("submitBtn").addEventListener("click", function(event) {

    event.preventDefault();

    var senderName = document.getElementById("senderName").value;
    var formStatus = document.getElementById("formStatus");

    if (senderName === "") {
        alert("Please enter your name.");
    }
    else {
        formStatus.textContent = "Sending message...";

        // Display confirmation after 3 seconds
        setTimeout(function() {
            formStatus.textContent =
                "Thank you, " + senderName +
                "! Message sent successfully!";
        }, 3000);
    }
});
