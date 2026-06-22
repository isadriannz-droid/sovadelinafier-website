document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    link.blur();
  });
});

const reduceMotion = false;

if (!reduceMotion) {
  const particleField = document.createElement("div");
  particleField.className = "metal-particles";
  particleField.setAttribute("aria-hidden", "true");

  for (let index = 0; index < 20; index += 1) {
    const particle = document.createElement("i");
    const size = 2 + Math.random() * 5;
    particle.style.setProperty("--x", `${Math.random() * 100}vw`);
    particle.style.setProperty("--size", `${size}px`);
    particle.style.setProperty("--duration", `${14 + Math.random() * 22}s`);
    particle.style.setProperty("--delay", `${Math.random() * -30}s`);
    particle.style.setProperty("--drift", `${-55 + Math.random() * 110}px`);
    particle.style.setProperty("--rotation", `${180 + Math.random() * 540}deg`);
    particleField.appendChild(particle);
  }

  document.body.prepend(particleField);

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".section-heading, .about-intro, .about-facts, .about-story, .material-card, .steps article, .cta-section > *")
    .forEach((element, index) => {
      element.classList.add("reveal");
      element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
      revealObserver.observe(element);
    });

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number.parseInt(element.textContent, 10);
      const startTime = performance.now();

      const updateCount = (time) => {
        const progress = Math.min((time - startTime) / 650, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = String(Math.max(0, Math.round(target * eased))).padStart(2, "0");
        if (progress < 1) requestAnimationFrame(updateCount);
      };

      requestAnimationFrame(updateCount);
      countObserver.unobserve(element);
    });
  }, { threshold: 0.75 });

  document.querySelectorAll(".card-number, .steps article > span").forEach((number) => {
    countObserver.observe(number);
  });
}

if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".button, .brand-mark, .material-icon").forEach((element) => {
    element.classList.add("magnetic");

    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.13;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.13;
      element.style.setProperty("--magnet-x", `${x}px`);
      element.style.setProperty("--magnet-y", `${y}px`);
    });

    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--magnet-x", "0px");
      element.style.setProperty("--magnet-y", "0px");
    });
  });
}
