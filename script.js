const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("bioButton").addEventListener("click", () => {
  const role = document.getElementById("bioRole").value.trim();
  const interest = document.getElementById("bioInterest").value.trim();
  const output = document.getElementById("bioOutput");
  if (!role && !interest) {
    output.textContent = "Please enter at least your role or an interest.";
    return;
  }
  output.textContent = `Hello! I am Yubaraj Kunwar, ${role ? "a " + role : "a curious learner"}. I am interested in ${interest || "learning and personal growth"}. I enjoy exploring ideas, developing useful skills and creating a positive impact through my work.`;
});

const studyIdeas = [
  "Write down 5 key ideas about {topic}. Explain each one in your own words, then create 3 practice questions.",
  "Use the Feynman method for {topic}: explain it simply as if teaching a younger student, then identify what you still need to review.",
  "Create a one-page concept map for {topic}. Add definitions, examples and connections between ideas.",
  "Try a 25-minute focused session on {topic}, take a short break, then solve or answer 5 questions without looking at your notes."
];

document.getElementById("studyButton").addEventListener("click", () => {
  const topic = document.getElementById("studyTopic").value.trim();
  const output = document.getElementById("studyOutput");
  if (!topic) {
    output.textContent = "Please enter a topic first.";
    return;
  }
  const index = Math.floor(Math.random() * studyIdeas.length);
  output.textContent = studyIdeas[index].replaceAll("{topic}", topic);
});
