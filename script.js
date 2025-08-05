// Highlighting your specific three projects with titles, summaries, and matching your attached images!
const projects = [
  {
    title: "Basics of Web Development",
    desc: "A fundamental web development project focusing on building a simple webpage using HTML, styling it with CSS, and adding JavaScript interactivity. Included headings, text, images, and a dynamic button alert.",
    img: "image copy.png"
  },
  {
    title: "Intermediate HTML, CSS, and JavaScript",
    desc: "An intermediate project demonstrating form creation, validation with JavaScript, responsive layouts using Flexbox and CSS Grid, and a dynamic To-Do List—all built to enhance my DOM and layout skills.",
    img: "image copy 2.png"
  },
  {
    title: "Advanced Styling and JavaScript",
    desc: "Built fully responsive designs with media queries, plus more advanced JavaScript like interactive quizzes/image carousels and fetching live data from APIs. Showcased advanced web interactivity.",
    img: "image copy 3.png"
  }
];

const projectsList = document.getElementById('projects-list');
if (projectsList) {
  projects.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-title">${p.title}</div>
      <div class="project-desc">${p.desc}</div>
      <img class="project-img" src="${p.img}" alt="${p.title}" />
    `;
    projectsList.appendChild(card);
  });
}

// Contact form handling and smooth scrolling
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    status.textContent = "Thank you for reaching out, " + form.name.value + "! (This is a demo form.)";
    form.reset();
  });

  document.querySelectorAll('.sidebar nav a').forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href').substring(1);
      const section = document.getElementById(targetId);
      if (section) {
        e.preventDefault();
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
