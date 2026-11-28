// ============================================================
// script.js - JavaScript for Benjamin Ongeri Mosoti's portfolio
//
// 1. Select the page elements
// 2. Hamburger menu
// 3. Greeting by time of day
// 4. "Change greeting" button
// 5. Projects built from a list (with Show more / fewer)
// 6. Contact form validation
// 7. Footer year
// ============================================================


// ---------- 1. Select the page elements (DOM selection) ----------
const menuToggle   = document.getElementById("menuToggle");
const navLinks     = document.getElementById("navLinks");

const timeGreeting = document.getElementById("timeGreeting");
const greetingWord = document.getElementById("greetingWord");
const greetingNote = document.getElementById("greetingNote");
const greetingBtn  = document.getElementById("greetingBtn");

const projectsGrid  = document.getElementById("projectsGrid");
const projectsBtn   = document.getElementById("projectsBtn");
const projectCount  = document.getElementById("projectCount");

const form         = document.getElementById("contactForm");
const nameInput    = document.getElementById("name");
const emailInput   = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError    = document.getElementById("nameError");
const emailError   = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const charCount    = document.getElementById("charCount");
const formStatus   = document.getElementById("formStatus");

const yearSpan     = document.getElementById("year");


// ---------- 2. Hamburger menu ----------

// Opens (true) or closes (false) the menu
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

// Switches the menu: if it is open, close it. If it is closed, open it.
function toggleMenu() {
  const isOpen = navLinks.classList.contains("open");
  setMenu(!isOpen);
}

// Click the hamburger button
menuToggle.addEventListener("click", toggleMenu);

// Close the menu after a link is tapped
const menuLinks = navLinks.querySelectorAll("a");
menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

// If the screen grows to desktop size, reset the menu
window.addEventListener("resize", function () {
  if (window.innerWidth > 850) {
    setMenu(false);
  }
});


// ---------- 3. Greeting by time of day ----------
function getTimeGreeting() {
  const hour = new Date().getHours();   // 0 to 23

  if (hour < 12) {
    return "GOOD MORNING";
  } else if (hour < 17) {
    return "GOOD AFTERNOON";
  } else {
    return "GOOD EVENING";
  }
}

timeGreeting.textContent = getTimeGreeting() + " 😊";


// ---------- 4. "Change greeting" button ----------
const greetings = [
  { word: "Hola",    note: "Hola means hello in Spanish" },
  { word: "Habari",  note: "Habari means hello in Swahili" },
  { word: "Hello",   note: "Hello is how we say hi in English" },
  { word: "Bonjour", note: "Bonjour means hello in French" },
  { word: "Ciao",    note: "Ciao means hello in Italian" }
  { word: "Konnichiwa", note: "Konnichiwa means hello in Japanese" },
  { word: "guten tag", note: "guten tag means hello in German" }
];

let greetingIndex = 0;

function changeGreeting() {
  // go to the next greeting, and back to the first after the last
  greetingIndex = greetingIndex + 1;
  if (greetingIndex >= greetings.length) {
    greetingIndex = 0;
  }

  // fade out, change the text, then fade back in
  greetingWord.classList.add("fade-out");
  greetingNote.classList.add("fade-out");

  setTimeout(function () {
    greetingWord.textContent = greetings[greetingIndex].word;
    greetingNote.textContent = greetings[greetingIndex].note;
    greetingWord.classList.remove("fade-out");
    greetingNote.classList.remove("fade-out");
  }, 250);
}

greetingBtn.addEventListener("click", changeGreeting);


// ---------- 5. Projects built from a list ----------
// To add a project, add one more { ... } to this list.
const projects = [
  {
    title: "Personal Portfolio",
    description: "A personal website built with HTML, CSS and JavaScript to showcase my skills, interests and projects.",
    tags: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Student Management System",
    description: "A learning project focused on organizing student information using programming.",
    tags: ["Python", "OOP"]
  },
  {
    title: "Database Project",
    description: "A project exploring how databases store, organize and retrieve information.",
    tags: ["MySQL", "Database"]
  },
  {
    title: "Login and Register System",
    description: "Users can register and log in. Every registered person is saved in a MySQL database, with an admin page and a login log.",
    tags: ["PHP", "MySQL", "XAMPP"]
  },
  {
    title: "Nairobi Book Haven Database",
    description: "An entity relationship diagram for a bookstore, built as an interactive page using crow's foot notation.",
    tags: ["ERD", "HTML", "CSS"]
  },
  {
    title: "Library Database",
    description: "A library management system in Microsoft Access with tables, relationships, queries, forms and reports.",
    tags: ["Access", "Queries", "Reports"]
  }
];

const projectsAtStart = 3;     // how many cards show first
let showingAll = false;

// Builds ONE project card from one project in the list
function createProjectCard(project, isNew) {
  const card = document.createElement("article");
  card.className = "project-card";
  if (isNew) {
    card.classList.add("new");   // makes the card fade in
  }

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  card.appendChild(title);
  card.appendChild(description);

  project.tags.forEach(function (tagText) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = tagText;
    card.appendChild(tag);
  });

  return card;
}

// Clears the grid and draws the cards again
function renderProjects() {
  projectsGrid.innerHTML = "";

  let list;
  if (showingAll) {
    list = projects;
  } else {
    list = projects.slice(0, projectsAtStart);
  }

  list.forEach(function (project, index) {
    const isNew = index >= projectsAtStart;
    projectsGrid.appendChild(createProjectCard(project, isNew));
  });

  // update the text and the button
  projectCount.textContent = "Showing " + list.length + " of " + projects.length + " projects";

  if (showingAll) {
    projectsBtn.textContent = "Show fewer projects";
  } else {
    projectsBtn.textContent = "Show more projects (" + (projects.length - projectsAtStart) + ")";
  }
  projectsBtn.setAttribute("aria-expanded", showingAll);
}

projectsBtn.addEventListener("click", function () {
  showingAll = !showingAll;
  renderProjects();
});

renderProjects();


// ---------- 6. Contact form validation ----------

// Returns true if the email looks like name@something.com
function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return pattern.test(email);
}

// Shows an error under a field (or clears it if message is empty)
function showFieldMessage(input, errorElement, message) {
  errorElement.textContent = message;

  if (message === "") {
    input.classList.remove("invalid");
    input.classList.add("valid");
  } else {
    input.classList.remove("valid");
    input.classList.add("invalid");
  }
}

// Each check returns true if the field is OK
function checkName() {
  const value = nameInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Please enter your name.";
  } else if (value.length < 2) {
    message = "Your name must be at least 2 characters.";
  }

  showFieldMessage(nameInput, nameError, message);
  return message === "";
}

function checkEmail() {
  const value = emailInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Please enter your email.";
  } else if (!validateEmail(value)) {
    message = "Please enter a valid email, like name@example.com.";
  }

  showFieldMessage(emailInput, emailError, message);
  return message === "";
}

function checkMessage() {
  const value = messageInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Please write a message.";
  } else if (value.length < 10) {
    message = "Your message must be at least 10 characters.";
  }

  showFieldMessage(messageInput, messageError, message);
  return message === "";
}

// Check a field when the person leaves it
nameInput.addEventListener("blur", checkName);
emailInput.addEventListener("blur", checkEmail);
messageInput.addEventListener("blur", checkMessage);

// While typing: fix the error message as soon as the problem is fixed
nameInput.addEventListener("input", function () {
  if (nameInput.classList.contains("invalid")) { checkName(); }
});
emailInput.addEventListener("input", function () {
  if (emailInput.classList.contains("invalid")) { checkEmail(); }
});
messageInput.addEventListener("input", function () {
  charCount.textContent = messageInput.value.length + " / 500";
  if (messageInput.classList.contains("invalid")) { checkMessage(); }
});

// When the form is sent
form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  // check every field (so all the errors show at once)
  const nameOk    = checkName();
  const emailOk   = checkEmail();
  const messageOk = checkMessage();

  if (nameOk && emailOk && messageOk) {
    // everything is correct
    const name = nameInput.value.trim();
    formStatus.className = "form-status success";
    formStatus.textContent = "Thank you, " + name + "! Your message has been received.";

    form.reset();
    charCount.textContent = "0 / 500";
    nameInput.classList.remove("valid");
    emailInput.classList.remove("valid");
    messageInput.classList.remove("valid");
  } else {
    // at least one field is wrong
    formStatus.className = "form-status error";
    formStatus.textContent = "Please fix the errors above and try again.";

    // put the cursor in the first wrong field
    if (!nameOk) {
      nameInput.focus();
    } else if (!emailOk) {
      emailInput.focus();
    } else {
      messageInput.focus();
    }
  }
});


// ---------- 7. Footer year ----------
yearSpan.textContent = new Date().getFullYear();
