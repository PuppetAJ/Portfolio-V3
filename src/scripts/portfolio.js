// CREDIT FOR ORIGINAL CODE:
// https://codepen.io/hakimel/pen/QdWpRv?utm_source=extension&utm_medium=click&utm_campaign=muzli

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");
const header = document.querySelector(".head");

// Future idea: add friction to the velocity to make it feel more natural
let time = 0,
  velocity = 0.1,
  velocityTarget = 0.015,
  width,
  height,
  lastX,
  lastY,
  r1;

// Spacing options
// 3, 4, 5, 6, 7, 8, 9
const MAX_OFFSET = 450;
const SPACING = 4;
const POINTS = Math.floor(MAX_OFFSET / SPACING);
const PEAK = MAX_OFFSET;
const POINTS_PER_LAP = 5;
const SHADOW_STRENGTH = 10;

const render = () => {
  let x,
    y,
    cx = width / 2,
    cy = height / 2;

  // Gradient
  const grd = context.createRadialGradient(cx, cy, r1, width, height, 30);

  grd.addColorStop(0.5, "rgb(248, 108, 253");
  grd.addColorStop(0.6, "rgb(80, 102, 228");
  grd.addColorStop(0.2, "rgb(80, 102, 228");

  context.globalCompositeOperation = "lighter";
  context.strokeStyle = grd;
  context.shadowColor = grd;
  context.lineWidth = 2;
  context.beginPath();

  // 112

  for (let i = POINTS; i > 0; i--) {
    let value = i * SPACING + (time % SPACING);

    const ax = Math.sin(value / POINTS_PER_LAP) * Math.PI,
      ay = Math.cos(value / POINTS_PER_LAP) * Math.PI * 0.9;

    (x = ax * value), (y = ay * value * 0.35);

    const o = 1 - Math.floor(PEAK / PEAK);

    y -= Math.pow(o, 2) * 200;
    y += (200 * value) / MAX_OFFSET;
    y += (x / cx) * width * 0.1;

    y -= 15;

    y = Math.floor(y);

    context.globalAlpha = 1 - value / MAX_OFFSET;
    context.shadowBlur = SHADOW_STRENGTH * o;

    context.lineTo(cx + x, cy + y);
    context.stroke();

    context.beginPath();
    context.moveTo(cx + x, cy + y);
  }

  // context.lineTo(cx, cy - 500);
  // context.lineTo(cx, 0);
  // context.stroke();
};

const onMouseDown = (event) => {
  lastX = event.clientX;
  lastY = event.clientY;

  document.addEventListener("mousemove", onMouseMove);
  document.addEventListener("mouseup", onMouseUp);
};

const onMouseMove = (event) => {
  let vx = (event.clientX - lastX) / 100;
  let vy = (event.clientY - lastY) / 100;

  if (event.clientY < height / 2) vx *= -1;
  if (event.clientX > width / 2) vy *= -1;

  velocityTarget = vx + vy;

  lastX = event.clientX;
  lastY = event.clientY;
};

const onMouseUp = (e) => {
  // e.preventDefault();
  document.removeEventListener("mousemove", onMouseMove);
  document.removeEventListener("mouseup", onMouseUp);
};

const onTouchStart = (event) => {
  // event.stopPropagation();
  // event.preventDefault();

  lastX = event.touches[0].clientX;
  lastY = event.touches[0].clientY;

  document.addEventListener("touchmove", onTouchMove);
  document.addEventListener("touchend", onTouchEnd);
};

const onTouchMove = (event) => {
  let vx = (event.touches[0].clientX - lastX) / 100;
  let vy = (event.touches[0].clientY - lastY) / 100;

  if (event.touches[0].clientY < height / 2) vx *= -1;
  if (event.touches[0].clientX > width / 2) vy *= -1;

  velocityTarget = vx + vy;

  lastX = event.touches[0].clientX;
  lastY = event.touches[0].clientY;
};

const onTouchEnd = () => {
  document.removeEventListener("touchmove", onTouchMove);
  document.removeEventListener("touchend", onTouchEnd);
};

const resize = () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;

  if (window.innerWidth > 1500) {
    r1 = window.innerWidth * 0.5;
  } else if (window.innerWidth <= 1500 && window.innerWidth > 1000) {
    r1 = 700;
  } else if (window.innerWidth <= 1000) {
    r1 = 450;
  }
};

const clear = () => {
  context.clearRect(0, 0, width, height);
};

const step = () => {
  time += velocity;
  velocity += (velocityTarget - velocity) * 0.3;
  clear();
  render();

  requestAnimationFrame(step);
};

const setup = () => {
  resize();
  step();

  window.addEventListener("resize", resize);
  window.addEventListener("mousedown", onMouseDown);
  document.addEventListener("touchstart", onTouchStart);
};

setup();

const projectArr = [
  {
    languages: "HTML, CSS",
    name: "Run Buddy basic website",
    description:
      "The first website I built during my program with UNCC. just a simple HTML/CSS site.",
    imgName: "runbuddy",
    alt: "Run Buddy website",
    githubLink: "https://github.com/PuppetAJ/run-buddy",
    // Placeholder until a live deploy URL is ready
    deployedLink: null,
  },
  {
    languages: "HTML, CSS, BULMA CSS, JS",
    name: "RoadE",
    description:
      "An app that lets you filter for events near you area by location, genre, and more. Stores search history.",
    imgName: "roade",
    alt: "RoadE website banner",
    githubLink: "https://github.com/areed98/RoadE",
    deployedLink: null,
  },
  {
    languages: "JS, NODE, EXPRESS, MYSQL, BOOTSTRAP",
    name: "Tech Blog Demo",
    description:
      "A demo tech blog app that allows you to login, create/edit posts, and add comments.",
    imgName: "blog",
    alt: "Tech blog demo website",
    githubLink: "https://github.com/PuppetAJ/14-Blog-AJ",
    deployedLink: null,
  },
  {
    languages: "JS, WEBPACK, WORKBOX, IDB, EXPRESS",
    name: "Just Another Text Editor",
    description:
      "A simple text editor PWA that can be installed on your machine and functions offline using service workers.",
    imgName: "jate",
    alt: "Just another text editor website",
    githubLink: "https://github.com/PuppetAJ/19-TextEditor-AJ",
    deployedLink: null,
  },
  {
    languages: "JS, THREE.JS, MYSQL, HANDLEBARS",
    name: "GrimRepo",
    description:
      "A 3D card game heavily based off of the game Inscryption. It features user authentication, highscore tracking, and many custom cards to use.",
    imgName: "grimrepo",
    alt: "The GrimRepo website",
    githubLink: "https://github.com/PuppetAJ/GrimRepo",
    deployedLink: null,
  },
  {
    languages: "JS, REACT THREE FIBER, MONGODB, REACT.JS",
    name: "Chunk'd",
    description:
      "A 3D recreation of a minecraft chunk featuring procedurally generated terrian and a forum to post builds. It's also a PWA!",
    imgName: "chunkd",
    alt: "The Chunkd website",
    githubLink: "https://github.com/PuppetAJ/ReactMC",
    deployedLink: null,
  },
];

const projectsContainer = document.querySelector(".projects-container");

const eyeIconSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
`;

const githubIconSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
`;

const setProjectHover = (imageWrapper, active) => {
  imageWrapper.classList.toggle("is-dimmed", active);
  const buttons = imageWrapper.querySelector(".project-button-wrapper");
  buttons?.classList.toggle("is-visible", active);
};

const createProject = (props) => {
  const {
    languages,
    name,
    description,
    imgName,
    githubLink,
    deployedLink,
    alt,
  } = props;

  const articleWrapper = document.createElement("article");
  const imageWrapper = document.createElement("div");
  const buttonWrapper = document.createElement("div");
  const githubButton = document.createElement("a");
  const deployedButton = document.createElement("a");
  const projectImage = document.createElement("img");

  const projectTextWrapper = document.createElement("div");
  const projectLanguages = document.createElement("h3");
  const projectName = document.createElement("h2");
  const projectDescription = document.createElement("p");

  const githubButtonText = document.createElement("span");
  const deployedButtonText = document.createElement("span");

  articleWrapper.classList.add("project-format");
  imageWrapper.classList.add("project-image");
  buttonWrapper.classList.add("project-button-wrapper");
  githubButton.classList.add("project-button");
  deployedButton.classList.add("project-button");
  projectImage.classList.add("project-img-format");
  projectTextWrapper.classList.add("project-text");

  projectLanguages.textContent = languages;
  projectName.textContent = name;
  projectDescription.textContent = description;

  githubButtonText.textContent = "GitHub";
  deployedButtonText.textContent = "View Preview";

  githubButton.innerHTML = githubIconSvg;
  githubButton.appendChild(githubButtonText);
  githubButton.setAttribute("href", githubLink);
  githubButton.setAttribute("target", "_blank");
  githubButton.setAttribute("rel", "noreferrer");

  deployedButton.innerHTML = eyeIconSvg;
  deployedButton.appendChild(deployedButtonText);
  if (deployedLink) {
    deployedButton.setAttribute("href", deployedLink);
    deployedButton.setAttribute("target", "_blank");
    deployedButton.setAttribute("rel", "noreferrer");
  } else {
    deployedButton.setAttribute("href", "#");
    deployedButton.setAttribute("aria-disabled", "true");
    deployedButton.setAttribute("title", "Live preview coming soon");
    deployedButton.classList.add("is-disabled");
    deployedButton.addEventListener("click", (e) => e.preventDefault());
  }

  projectImage.setAttribute("alt", alt);
  projectImage.setAttribute("src", `/resources/images/${imgName}.webp`);

  buttonWrapper.appendChild(githubButton);
  buttonWrapper.appendChild(deployedButton);
  imageWrapper.appendChild(projectImage);
  imageWrapper.appendChild(buttonWrapper);

  projectTextWrapper.appendChild(projectLanguages);
  projectTextWrapper.appendChild(projectName);
  projectTextWrapper.appendChild(projectDescription);

  articleWrapper.appendChild(imageWrapper);
  articleWrapper.appendChild(projectTextWrapper);

  imageWrapper.addEventListener("mouseenter", () => setProjectHover(imageWrapper, true));
  imageWrapper.addEventListener("mouseleave", () => setProjectHover(imageWrapper, false));
  imageWrapper.addEventListener("focusin", () => setProjectHover(imageWrapper, true));
  imageWrapper.addEventListener("focusout", (e) => {
    if (!imageWrapper.contains(e.relatedTarget)) {
      setProjectHover(imageWrapper, false);
    }
  });

  return articleWrapper;
};

projectArr.forEach((el) => {
  projectsContainer.appendChild(createProject(el));
});

const formInputs = document.querySelectorAll(".form-input");
const submitButton = document.querySelector(".form-button");

const validateEmail = (email) => {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
};

const validateInputs = () => {
  formInputs.forEach((el) => {
    validateInput(el);
  });
};

const validateInput = (el) => {
  if (el.value === "") {
    el.style.outline = "1px solid red";
  } else {
    el.style.outline = "transparent";
  }

  if (el.id === "email") {
    if (!validateEmail(el.value)) {
      el.style.outline = "1px solid red";
    } else {
      el.style.outline = "transparent";
    }
  }
};

formInputs.forEach((el) => {
  el.addEventListener("focus", (e) => {
    console.log(e.target);
    el.style.outline = "1px solid #9e88cc";
  });

  el.addEventListener("blur", (e) => {
    // el.style.outline = "transparent";
    validateInput(e.target);
  });
});

submitButton.addEventListener("click", (e) => {
  e.preventDefault();
  validateInputs();
});

const sidebars = document.querySelector(".sidebars");

let observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.target.classList.contains("content-body")) {
        if (entry.isIntersecting) {
          sidebars.style.opacity = 1;
        } else {
          sidebars.style.opacity = 0;
        }
      }
    });
  },
  {
    threshold: 0.15,
  }
);

let observer2 = new IntersectionObserver(
  (entries, observer) => {
    entries.filter((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.6,
  }
);

let observer3 = new IntersectionObserver(
  (entries, observer) => {
    entries.filter((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.3,
  }
);

document.querySelectorAll(".content-body").forEach((el) => {
  observer.observe(el);
});

document.querySelectorAll(".fade-in").forEach((el) => {
  observer2.observe(el);
});

document.querySelectorAll(".fade-in-proj").forEach((el) => {
  observer3.observe(el);
});

// resize logic for skills section
// Future: Add typing icon on main header
