const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

// Preloader
const preloader = document.querySelector(".preloader");
const fill = document.querySelector(".preloader__fill");
const progressBar = document.querySelector(".scroll-progress");
const html = document.documentElement;

window.addEventListener("load", () => {
  let value = 0;
  const interval = setInterval(() => {
    value += Math.random() * 22;
    if (value >= 100) {
      value = 100;
      clearInterval(interval);
    }
    fill.style.width = `${value}%`;
  }, 80);

  setTimeout(() => {
    preloader.classList.add("is-hidden");
    document.body.classList.add("ready");
  }, 900);
});

// Smooth scrolling with Lenis
if (!prefersReducedMotion) {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

// GSAP reveal animations
if (!prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 28, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      },
    );
  });
}

// Progress bars and header hide on scroll
const header = document.querySelector(".site-header");
const progressBars = document.querySelectorAll(".progress span");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxHeight > 0 ? (scrollTop / maxHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;

  if (scrollTop > 120) {
    header.classList.add("is-hidden");
  } else {
    header.classList.remove("is-hidden");
  }

  progressBars.forEach((bar) => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      bar.style.width = `${bar.dataset.progress}%`;
    }
  });
});

// Typing effect
const words = [
  "Frontend Developer",
  "AI Medical Imaging Learner",
  "Designing unforgettable experiences",
];
const target = document.getElementById("typingText");
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!target) return;
  const currentWord = words[wordIndex];
  target.textContent = currentWord.substring(0, charIndex);

  if (!isDeleting && charIndex < currentWord.length) {
    charIndex++;
    setTimeout(typeLoop, 80);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 50);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeLoop, 900);
  }
}

typeLoop();

// Hero profession slider (rotate h1 lines one-by-one)
const heroLines = document.querySelectorAll(".hero h1 .line");
let heroLineIndex = 0;

function showHeroLine(index) {
  heroLines.forEach((el, i) => el.classList.toggle("active", i === index));
}

if (heroLines.length) {
  // show first line immediately
  showHeroLine(0);

  if (!prefersReducedMotion) {
    setInterval(() => {
      heroLineIndex = (heroLineIndex + 1) % heroLines.length;
      showHeroLine(heroLineIndex);
    }, 3000);
  }
}

// Theme toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle?.addEventListener("click", () => {
  const current =
    html.getAttribute("data-theme") === "light" ? "dark" : "light";
  html.setAttribute("data-theme", current);
  themeToggle.textContent = current === "light" ? "☀" : "☾";
});

// Language toggle
const langToggle = document.getElementById("langToggle");
const langTargets = document.querySelectorAll("[data-lang-en]");
langToggle?.addEventListener("click", () => {
  const isAmharic = langToggle.textContent === "AM";
  langToggle.textContent = isAmharic ? "EN" : "AM";
  langTargets.forEach((el) => {
    const next = isAmharic ? el.dataset.langEn : el.dataset.langAm;
    el.textContent = next;
  });
});

// Music toggle
const musicToggle = document.getElementById("musicToggle");
musicToggle?.addEventListener("click", () => {
  const active = musicToggle.dataset.active === "true";
  musicToggle.dataset.active = String(!active);
  musicToggle.textContent = active ? "♫" : "♪";
});

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const siteNav = document.querySelector(".site-nav");
navToggle?.addEventListener("click", () => {
  siteNav.classList.toggle("is-open");
});

// Magnetic buttons
const magneticElements = document.querySelectorAll(".magnetic");
magneticElements.forEach((element) => {
  element.addEventListener("mousemove", (event) => {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const offsetX = (x - rect.width / 2) / 12;
    const offsetY = (y - rect.height / 2) / 12;
    element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  });

  element.addEventListener("mouseleave", () => {
    element.style.transform = "";
  });
});

// Custom cursor glow
const cursorGlow = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", (event) => {
  cursorGlow.animate(
    {
      left: `${event.clientX}px`,
      top: `${event.clientY}px`,
    },
    { duration: 900, fill: "forwards" },
  );
});

// Project filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !match);
    });
  });
});

// Carousel
const carousel = document.getElementById("certificateCarousel");
const slides = carousel?.querySelectorAll(".certificate-card");
let activeSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
}

carousel?.querySelectorAll(".carousel-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const direction = btn.dataset.direction === "next" ? 1 : -1;
    activeSlide = (activeSlide + direction + slides.length) % slides.length;
    showSlide(activeSlide);
  });
});
setInterval(() => {
  activeSlide = (activeSlide + 1) % slides.length;
  showSlide(activeSlide);
}, 4000);

// Testimonial slider
const testimonials = document.querySelectorAll(".testimonial-card");
let activeTestimonial = 0;
function showTestimonial(index) {
  testimonials.forEach((card, i) =>
    card.classList.toggle("active", i === index),
  );
}
setInterval(() => {
  activeTestimonial = (activeTestimonial + 1) % testimonials.length;
  showTestimonial(activeTestimonial);
}, 4200);

// Contact form validation
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name")?.toString().trim() || "";
  const email = data.get("email")?.toString().trim() || "";
  const message = data.get("message")?.toString().trim() || "";

  if (!name || !email || !message) {
    formStatus.textContent = "Please complete every field before submitting.";
    return;
  }

  if (!email.includes("@")) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }

  formStatus.textContent = "Thanks — your message is ready to send.";
  form.reset();
});

// Command palette
const commandPalette = document.getElementById("commandPalette");
const commandInput = document.getElementById("commandInput");
const commandList = document.getElementById("commandList");
const commands = [
  { label: "Go to About", href: "#about" },
  { label: "Go to Skills", href: "#skills" },
  { label: "Go to Projects", href: "#projects" },
  { label: "Go to Contact", href: "#contact" },
];

function renderCommands(query = "") {
  const filtered = commands.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()),
  );
  commandList.innerHTML = filtered
    .map(
      (item) =>
        `<li><button data-href="${item.href}">${item.label}</button></li>`,
    )
    .join("");
}

renderCommands();
commandList?.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  document
    .querySelector(button.dataset.href)
    ?.scrollIntoView({ behavior: "smooth" });
  commandPalette.classList.remove("is-open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !event.metaKey && !event.ctrlKey) {
    event.preventDefault();
    commandPalette.classList.add("is-open");
    commandInput.focus();
  }

  if (event.key === "Escape") {
    commandPalette.classList.remove("is-open");
  }
});

commandInput?.addEventListener("input", (event) =>
  renderCommands(event.target.value),
);
