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
// Create custom project objects
var project1 = {
    title: "Automated Slideshow",
    summary: "Displays images and captions using JavaScript timing functions.",
    image: "placeholder1.png",
    link: "https://github.com/"
};

var project2 = {
    title: "Restaurant Bill Splitter",
    summary: "Calculates restaurant tips, total bills, and individual payments.",
    image: "placeholder2.png",
    link: "https://github.com/"
};

var project3 = {
    title: "Form Validation",
    summary: "Validates user input using jQuery and validator.js.",
    image: "placeholder3.png",
    link: "https://github.com/"
};

// Create an array containing the project objects
var projects = [project1, project2, project3];

// Check for stored project information
if (sessionStorage.getItem("projects") === null) {
    sessionStorage.setItem("projects", JSON.stringify(projects));
}
else {
    projects = JSON.parse(sessionStorage.getItem("projects"));
}

// Select the project section
var projectList = document.getElementById("projectList");

// Dynamically display each project
for (var i = 0; i < projects.length; i++) {

    var projectDiv = document.createElement("div");
    projectDiv.className = "projectCard";

    var title = document.createElement("h3");
    title.textContent = projects[i].title;

    var summary = document.createElement("p");
    summary.textContent = projects[i].summary;

    var image = document.createElement("img");
    image.src = projects[i].image;
    image.alt = projects[i].title;
    image.width = 200;

    var link = document.createElement("a");
    link.href = projects[i].link;
    link.textContent = "View Repository";

    projectDiv.appendChild(title);
    projectDiv.appendChild(summary);
    projectDiv.appendChild(image);
    projectDiv.appendChild(document.createElement("br"));
    projectDiv.appendChild(link);

    projectList.appendChild(projectDiv);
}

// Display featured content based on project count
if (projects.length < 3) {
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
