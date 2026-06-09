async function loadProjects() {
    try {
        const response = await fetch("/api/projects");
        const projects = await response.json();

        const container = document.getElementById("projects");

        container.innerHTML = "";

        projects.forEach(project => {
            ccontainer.innerHTML += `
<div class="project-card">

    <h3>${project.title}</h3>

    <p>${project.description}</p>

    <div class="project-buttons">

        <a href="${project.github}"
           target="_blank"
           class="project-btn">
           GitHub
        </a>

        <a href="${project.live}"
           target="_blank"
           class="project-btn live-btn">
           Live Demo
        </a>

    </div>

</div>
`;
const texts = [
    "Full Stack Developer",
    "Cybersecurity Enthusiast",
    "Problem Solver",
    "Open to Opportunities"
];

let textIndex = 0;
let charIndex = 0;

function typeEffect() {

    const element = document.getElementById("typing-text");

    if (charIndex < texts[textIndex].length) {
        element.textContent += texts[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    const element = document.getElementById("typing-text");

    if (charIndex > 0) {
        element.textContent =
            texts[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(typeEffect, 300);
    }
}

typeEffect();
        });
    } catch (error) {
        console.error(error);
    }
}

loadProjects();