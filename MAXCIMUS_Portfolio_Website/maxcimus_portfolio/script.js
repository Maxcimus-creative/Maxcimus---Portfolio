/*
  MAXCIMUS PORTFOLIO — CONTENT EDITOR
  EDITABLE CONTENT IS IN THIS FILE. The layout code starts after the project lists.

  HOW TO ADD A PHOTO OR ARTWORK:
  1. Copy the image into assets/projects/.
  2. Add a project object to the correct list below.
  3. Change title, category, year, image, description, and tools.
  4. Use the exact image filename and extension.
*/

// EDIT YOUR INTRODUCTION, PROCESS NOTE, CONTACT EMAIL, AND SOCIAL LINKS HERE.
const portfolio = {
  introText: "I’m Maxcimus, a Multimedia Arts student from STI College Las Piñas and an aspiring multimedia artist. I explore visual storytelling through photography, graphic design, digital illustration, and 3D work. This portfolio is a collection of school projects, personal concepts, and creative experiments.",
  processText: "I believe every project starts with an idea worth exploring. I learn by observing, experimenting, making mistakes, and refining the details until the work communicates what I intended.",
  outroText: "Thanks for taking the time to explore my work. I’m open to creative opportunities, collaborations, and learning experiences. If something here caught your eye, let’s talk.",
  email: "viola.johnrusselli11p@gmail.com", // CHANGE THIS to your real email address.
  socials: [
    { name: "INSTAGRAM", url: "https://www.instagram.com/jrsivio/" }, // Replace with your profile URL.
    
  ],
  education: [
    { title: "Bachelor of Multimedia Arts", detail: "STI College Las Piñas · Currently studying", note: "Multimedia Arts undergraduate." },
    { title: "Senior High School", detail: "Graduate", note: "Western Institute of Science and Technology." }
  ],
  accolades: [
    { title: "Best Actor Award", detail: "Production Experience", note: "Won Best Actor Award in Intra-film festival at STI College Las Piñas." }
  ],
  skills: ["Photography", "Graphic Design", "Digital Illustration", "3D Modeling", "Visual Storytelling", "Adobe Photoshop", "Figma", "Krita", "Ibis Paint X", "OpenToonz", "Autodesk Maya" ]
};

// ILLUSTRATIONS — add new illustration projects inside these square brackets.
const illustrationProjects = [
  {
    title: "Biag ni Lam-ang",
    category: "Cover Illustration",
    year: "2026",
    image: "assets/projects/biag-ni-lam-ang.webp",
    description: "A cover illustration inspired by the Filipino epic Biag ni Lam-ang, bringing a familiar literary story into a visual composition.",
    tools: "Digital Illustration"
  },
  {
    title: "Maxcimus — Key Pose",
    category: "Character Illustration",
    year: "2026",
    image: "assets/projects/maxcimus-key-pose.webp",
    description: "An original character illustration exploring pose, movement, and a dramatic fantasy-inspired presentation.",
    tools: "Digital Illustration"
  },
  {
    title: "FEAR — A Study of Emotion",
    category: "Digital Painting",
    year: "2026",
    image: "assets/projects/fear-study.webp",
    description: "A dark digital art study focused on expressing fear through color, contrast, and character imagery.",
    tools: "Digital Painting"
  },
  {
    title: "Digital Illustration Study",
    category: "Character Study",
    year: "2026",
    image: "assets/projects/digital-illustration-study.jpg",
    description: "An anime-inspired digital illustration study exploring color, facial expression, and stylized rendering.",
    tools: "Digital Illustration"
  },
  {
    title: "Maxcimus — Character Cover",
    category: "Original Character / Visual Concept",
    year: "2026",
    image: "assets/projects/maxcimus-character-cover.webp",
    description: "A personal character artwork used as a visual cover concept, featuring Maxcimus in a close-up composition.",
    tools: "Digital Illustration · Character Design"
  }
];

// PHOTOGRAPHY — the portrait post-processing piece is titled Simple Beauty of Elegance.
const photographyProjects = [
  {
    title: "Simple Beauty of Elegance",
    category: "Post-Processing",
    year: "2026",
    image: "assets/projects/simple-beauty-of-elegance.webp",
    description: "A post-processed portrait study that focuses on subtle lighting, expression, and the quiet elegance found in a simple moment.",
    tools: "Photography · Post-Processing"
  },
  {
    title: "Unseen in Plain Sight",
    category: "Street Photography",
    year: "2026",
    image: "assets/projects/unseen-in-plain-sight.webp",
    description: "A photograph that draws attention to a person and a moment that can easily be overlooked in an ordinary setting.",
    tools: "iPhone Photography · Post-Processing"
  },
  {
    title: "Welcome — Do Not Cross",
    category: "Architectural Photography",
    year: "2026",
    image: "assets/projects/welcome-do-not-cross.webp",
    description: "An architectural scene framed through light, shadow, and the contrast between an inviting sign and a closed space.",
    tools: "iPhone Photography · Post-Processing"
  },
  {
    title: "Alalay Ko Sarili Ko",
    category: "Street Photography",
    year: "2026",
    image: "assets/projects/alalay-ko-sarili-ko.webp",
    description: "A street photograph capturing an everyday scene and a moment of quiet perseverance.",
    tools: "iPhone Photography · Post-Processing"
  },
  {
    title: "Close-Up Flower",
    category: "Macro Photography",
    year: "2026",
    image: "assets/projects/close-up-flower.webp",
    description: "A close-up study of a small flower, focusing on its delicate details, texture, and natural color.",
    tools: "iPhone Photography · Close-Up"
  },
  {
    title: "Sunset Hour",
    category: "Urban Photography",
    year: "2026",
    image: "assets/projects/sunset-hour.webp",
    description: "An urban street scene captured during sunset, where warm evening light meets the movement of the city.",
    tools: "iPhone Photography · Post-Processing"
  },
  {
    title: "Tay, Bawal Po Dito",
    category: "Street Photography",
    year: "2026",
    image: "assets/projects/tay-bawal-po-dito.webp",
    description: "A candid street photograph that uses a small moment in a public space to tell a larger everyday story.",
    tools: "iPhone Photography · Post-Processing"
  }
];

// GRAPHIC DESIGN — layouts, campaign materials, and branding projects.
const graphicDesignProjects = [
  {
    title: "RETHREAD CO. — Denim Reborn",
    category: "Branding & Campaign",
    year: "2026",
    image: "assets/projects/rethread-denim-label.png",
    description: "A sustainable fashion campaign concept built around giving pre-loved denim a second life through redesigned tote bags. The message is: Old Denim, New Purpose.",
    tools: "Branding · Canva · Graphic Design"
  },
  {
    title: "Typography & Layout Study",
    category: "Editorial Layout",
    year: "2026",
    image: "assets/projects/typography-layout-study.webp",
    description: "A typography and layout exercise focused on arranging text and imagery into a clear, readable promotional design.",
    tools: "Canva · Typography · Layout"
  },
  {
    title: "FRONT COVER MAGAZINE - GREAT BOOKS - VIOLA",
    category: "Editorial Design",
    year: "2026",
    image: "assets/projects/FRONT COVER MAGAZINE - GREAT BOOKS - VIOLA.png",
    description: "A magazine cover design that combines typography, imagery, and layout to create a visually appealing and informative front page.",
    tools: "Canva · Graphic Design · Layout"
  },
  {
    title: "HAMARIAS POSTER - PRODUCT SHOT - VIOLA BMMA 312",
    category: "Poster Design",
    year: "2026",
    image: "assets/projects/HAMARIAS POSTER - PRODUCT SHOT - VIOLA BMMA 312.png",
    description: "A poster design for a product shot, emphasizing visual hierarchy, color contrast, and clear messaging to attract attention and convey information effectively.",
    tools: "Canva · Graphic Design · Poster Layout"
  },
 {
    title: "LUMIÈRE - VIOLA BMMA 312",
    category: "Poster Design",
    year: "2026",
    image: "assets/projects/LUMIÈRE - VIOLA BMMA 312.png",
    description: "A poster design that captures the essence of light and shadow in a creative composition.",
    tools: "Canva · Graphic Design · Poster Layout"
  },
  {
    title: "Rizal Poster",
    category: "Poster Design",
    year: "2026",
    image: "assets/projects/Rizal Poster VIOLA.png",
    description: "A poster design celebrating the legacy of Dr. José Rizal, incorporating historical elements and modern design principles.",
    tools: "Canva · Graphic Design · Poster Layout"
  }
];

// 3D WORKS — currently empty because no Maya renders have been added to this website yet.
// To add one, copy a render into assets/projects/ and paste a project object like the examples above.
const threeDProjects = [
  {
    title: "Gaming Room 1",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Gaming Room 1.png",
    description: "A low-poly environment design for a gaming space, focusing on functionality and visual appeal.",
    tools: "Autodesk Maya"
  },
  {
    title: "Gaming Room 3",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Gaming Room 3.png",
    description: "A low-poly environment design for a gaming space, focusing on functionality and visual appeal.",
    tools: "Autodesk Maya"
  },
  {
    title: "Hollow Knight Inspired Work 1",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Hollow Knight Inspired work 1.jpg",
    description: "A 3D model inspired by the art style of Hollow Knight, focusing on intricate details and atmospheric lighting.",
    tools: "Autodesk Maya"
  },
  {
    title: "Hollow Knight Inspired Work 2",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Hollow Knight Inspired work 2.jpg",
    description: "A 3D model inspired by the art style of Hollow Knight, focusing on intricate details and atmospheric lighting.",
    tools: "Autodesk Maya"
  },
  {
    title: "Hollow Knight Inspired Work 3",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Hollow Knight Inspired work 3.jpg",
    description: "A 3D model inspired by the art style of Hollow Knight, focusing on intricate details and atmospheric lighting.",
    tools: "Autodesk Maya"
  },
  {
    title: "Still Life Scene Knight Sword and Helmet",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Still Life Scene.jpg",
    description: "A 3D still life composition featuring a knight's sword and helmet, emphasizing realistic textures and lighting.",
    tools: "Autodesk Maya"
  },
  {
    title: "Ramen Shop 3D Model",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Viola_environment_3d.jpg",
    description: "A 3D model of a ramen shop, focusing on low-poly textures and interior design.",
    tools: "Autodesk Maya"
  },
  {
    title: "Ramen Noodles 3D Model",
    category: "3D Modeling",
    year: "2026",
    image: "assets/projects/Viola_ramen_3d.jpg",
    description: "A 3D model of ramen noodles, focusing on realistic textures and lighting.",
    tools: "Autodesk Maya"
  },
];

// OTHER CREATIVE WORKS — personal projects and visual experiments.
const otherWorksProjects = [
  
  { title: "Bago ang Huling Hakbang- Short Film",
    category: "Short Film",
    year: "2026",
    image: "assets/projects/Bago ang Huling Hakbang - Short Film.webp",
    description: "A short film project that explores themes of self-discovery and personal growth, showcasing narrative storytelling through visual media.",
    tools: "Filmmaking · Video Editing · Storyboarding"}
   
];

// ---------------------------------------------------------------------------
// DISPLAY CODE — you normally do not need to edit anything below this line.
// ---------------------------------------------------------------------------
const get = (id) => document.getElementById(id);
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

get("introText").textContent = portfolio.introText;
get("processText").textContent = portfolio.processText;
get("outroText").textContent = portfolio.outroText;
get("emailLink").href = `mailto:${portfolio.email}`;
get("emailLink").textContent = `${portfolio.email.toUpperCase()} ↗`;
get("year").textContent = new Date().getFullYear();

function showList(elementId, items) {
  get(elementId).innerHTML = items.map(item => `
    <article class="timeline-item">
      <strong>${escapeHTML(item.title)}</strong>
      <span>${escapeHTML(item.detail)}</span>
      <p>${escapeHTML(item.note)}</p>
    </article>
  `).join("");
}
showList("educationList", portfolio.education);
showList("accoladeList", portfolio.accolades);
get("skillsList").innerHTML = portfolio.skills.map(skill => `<span class="skill-pill">${escapeHTML(skill)}</span>`).join("");
get("socialLinks").innerHTML = portfolio.socials.map(link => `<a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.name)} ↗</a>`).join("");

// Build project cards and open the details dialog.
const allProjectLists = [illustrationProjects, photographyProjects, graphicDesignProjects, threeDProjects, otherWorksProjects];
const allProjects = allProjectLists.flat();
const dialog = get("projectDialog");

function renderProjects(elementId, projects, emptyId = null) {
  const grid = get(elementId);
  if (!projects.length) {
    grid.innerHTML = "";
    if (emptyId) get(emptyId).hidden = false;
    return;
  }
  if (emptyId) get(emptyId).hidden = true;
  grid.innerHTML = projects.map((project, index) => `
    <button class="project-card" type="button" data-project-index="${allProjects.indexOf(project)}" aria-label="View ${escapeHTML(project.title)} details">
      <span class="project-image"><img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)}" loading="lazy"></span>
      <span class="project-info">
        <span class="project-category">${escapeHTML(project.category)} · ${escapeHTML(project.year)}</span>
        <strong>${escapeHTML(project.title)}</strong>
      </span>
      <span class="project-arrow" aria-hidden="true">↗</span>
    </button>
  `).join("");
}

renderProjects("illustrationGrid", illustrationProjects);
renderProjects("photographyGrid", photographyProjects);
renderProjects("graphicDesignGrid", graphicDesignProjects);
renderProjects("threeDGrid", threeDProjects, "threeDEmpty");
renderProjects("otherWorksGrid", otherWorksProjects);

document.addEventListener("click", event => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  const project = allProjects[Number(card.dataset.projectIndex)];
  if (!project) return;
  get("dialogImage").src = project.image;
  get("dialogImage").alt = project.title;
  get("dialogCategory").textContent = `${project.category} / ${project.year}`;
  get("dialogTitle").textContent = project.title;
  get("dialogDescription").textContent = project.description;
  get("dialogTools").textContent = project.tools;
  dialog.showModal();
});

get("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

// Mobile navigation.
get("menuToggle").addEventListener("click", () => {
  const isOpen = get("navMenu").classList.toggle("open");
  get("menuToggle").setAttribute("aria-expanded", String(isOpen));
  get("menuToggle").setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  get("navMenu").classList.remove("open");
  get("menuToggle").setAttribute("aria-expanded", "false");
  get("menuToggle").setAttribute("aria-label", "Open navigation");
}));
