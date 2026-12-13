// Close the welcome modal
document.getElementById("closeModal").addEventListener("click", function() {
    document.getElementById("welcomeModal").style.display = "none";
});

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

// Retrieve the saved dark mode preference
var darkMode = document.getElementById("darkMode");

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("darkMode");
    darkMode.checked = true;
}

// Change and save the dark mode preference
darkMode.addEventListener("change", function() {

    if (darkMode.checked) {
        document.body.classList.add("darkMode");
        localStorage.setItem("darkMode", "true");
    }
    else {
        document.body.classList.remove("darkMode");
        localStorage.setItem("darkMode", "false");
    }
});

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
