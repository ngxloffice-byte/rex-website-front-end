const navbar = document.getElementById("mainNav");
const navLinks = [...document.querySelectorAll(".navbar .nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  const heroCarousel = document.getElementById("heroCarousel");
  if (heroCarousel) {
    heroCarousel.removeAttribute("data-bs-ride");
  }
}

const heroCopy = document.querySelector(".hero-copy");
const heroTitle = document.querySelector(".hero-title");
const heroLead = document.querySelector(".hero-lead");
const heroCarousel = document.getElementById("heroCarousel");
const heroSlides = [
  {
    title: "Security that stays<br>with your digital life.",
    lead: "Protect your PC, data, files, USB devices and online activity with one clear security workspace."
  },
  {
    title: "Keep every workstation<br>under control.",
    lead: "Manage protection across office PCs with practical tools for networks, devices and files."
  },
  {
    title: "Protect the work<br>you do anywhere.",
    lead: "Stay covered at home, in a studio or on the move with REX Protection on Windows."
  }
];

if (heroCarousel && heroCopy && heroTitle && heroLead) {
  heroCarousel.addEventListener("slide.bs.carousel", (event) => {
    const slide = heroSlides[event.to] || heroSlides[0];
    heroCopy.classList.add("is-changing");

    window.setTimeout(() => {
      heroTitle.innerHTML = slide.title;
      heroLead.textContent = slide.lead;
      heroCopy.classList.remove("is-changing");
    }, reduceMotion ? 0 : 280);
  });
}

const commandItems = [...document.querySelectorAll(".command-list div")];

if (commandItems.length) {
  const commandFeatureImage = document.getElementById("commandFeatureImage");
  const commandFeatureOverlay = document.getElementById("commandFeatureImageOverlay");
  let activeCommand = 0;
  let crossfadeAnimation = null;
  commandItems[activeCommand].classList.add("is-active");

  const showCommandFeature = (index) => {
    const item = commandItems[index];
    if (!item || !commandFeatureImage) return;
    if (index === activeCommand) return;

    if (crossfadeAnimation) {
      crossfadeAnimation.cancel();
      crossfadeAnimation = null;
      commandFeatureOverlay.style.opacity = "0";
    }

    commandItems[activeCommand].classList.remove("is-active");
    activeCommand = index;
    item.classList.add("is-active");

    if (reduceMotion || !commandFeatureOverlay) {
      commandFeatureImage.src = item.dataset.featureImage;
      commandFeatureImage.alt = item.dataset.featureAlt;
      return;
    }

    const preload = new Image();
    preload.onload = () => {
      if (index !== activeCommand) return;
      commandFeatureOverlay.src = item.dataset.featureImage;
      commandFeatureOverlay.alt = item.dataset.featureAlt;
      crossfadeAnimation = commandFeatureOverlay.animate(
        [
          { opacity: 0, transform: "scale(0.985)" },
          { opacity: 1, transform: "scale(1)" }
        ],
        {
          duration: 220,
          easing: "cubic-bezier(0.23, 1, 0.32, 1)",
          fill: "forwards"
        }
      );
      crossfadeAnimation.finished.then(() => {
        if (index !== activeCommand) return;
        commandFeatureImage.src = item.dataset.featureImage;
        commandFeatureImage.alt = item.dataset.featureAlt;
        crossfadeAnimation.cancel();
        commandFeatureOverlay.style.opacity = "0";
      }).catch(() => {});
    };
    preload.src = item.dataset.featureImage;
  };

  commandItems.forEach((item, index) => {
    item.addEventListener("mouseenter", () => showCommandFeature(index));
    item.addEventListener("focusin", () => showCommandFeature(index));
    item.addEventListener("click", () => showCommandFeature(index));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showCommandFeature(index);
      }
    });
  });

}

let scrollQueued = false;

function updateNavbar() {
  navbar.classList.toggle("scrolled", window.scrollY > 20);

  let currentSection = "features";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });
  scrollQueued = false;
}

window.addEventListener("scroll", () => {
  if (!scrollQueued) {
    scrollQueued = true;
    window.requestAnimationFrame(updateNavbar);
  }
}, { passive: true });

document.getElementById("year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal-section").forEach((section) => {
  revealObserver.observe(section);
});

const tagline = document.querySelector("[data-reveal-words]");

if (tagline) {
  const text = tagline.textContent.trim();
  tagline.textContent = "";

  text.split(/\s+/).forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "tagline-word";
    span.textContent = `${word}${index === text.split(/\s+/).length - 1 ? "" : " "}`;
    span.style.transitionDelay = reduceMotion ? "0ms" : `${Math.min(index * 60, 400)}ms`;
    tagline.appendChild(span);
  });

  if (reduceMotion) {
    tagline.querySelectorAll(".tagline-word").forEach((word) => word.classList.add("is-active"));
  } else {
    const wordObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-active");
          wordObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.8 });

    tagline.querySelectorAll(".tagline-word").forEach((word) => wordObserver.observe(word));
  }
}

document.querySelectorAll(".navbar-collapse .nav-link, .navbar-collapse .btn").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.querySelector(".navbar-collapse");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

updateNavbar();
