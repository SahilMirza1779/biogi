document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".hero-content > .cloud").forEach((cloud) => cloud.remove());

  const heroContent = document.querySelector(".hero-content");
  if (heroContent && !heroContent.querySelector(".hero-eyebrow")) {
    const eyebrow = document.createElement("div");
    eyebrow.className = "hero-eyebrow";
    eyebrow.innerHTML = '<i class="fa-solid fa-circle"></i> Trusted growth partner';
    heroContent.insertBefore(eyebrow, heroContent.querySelector("h1"));

    const trust = document.createElement("div");
    trust.className = "hero-trust";
    trust.innerHTML = '<span class="stars">★★★★★</span><span><strong>4.9/5</strong> client rating</span><span class="hero-trust-divider"></span><span><strong>250+</strong> projects delivered</span>'; 
    const firstButtonContainer = heroContent.querySelector(".col-6");
    if (firstButtonContainer) firstButtonContainer.insertAdjacentElement("afterend", trust);
  }
  const iconMap = {
    "SEO": "fa-magnifying-glass-chart",
    "CEO marketing": "fa-chart-line",
    "Content marketing": "fa-pen-nib",
    "Digital Marketing": "fa-bullhorn",
    "Market Research": "fa-chart-pie",
    "Social Ads Marketing": "fa-share-nodes",
    "keyword Research": "fa-key",
    "Technical": "fa-gears",
    "Authority": "fa-award",
    "Full-Funnel": "fa-filter-circle-dollar",
    "Market": "fa-magnifying-glass-location",
    "Management": "fa-layer-group",
    "Local": "fa-location-dot",
    "Paid": "fa-bullseye",
    "Social": "fa-users",
    "Live Data": "fa-chart-column",
    "Search Term": "fa-magnifying-glass",
    "Search Boosting": "fa-arrow-trend-up",
    "Maximize": "fa-rocket"
  };

  document.querySelectorAll(".detail-card h3, .package-card h3, .service-card h3, .agency-img h3").forEach((heading) => {
    const text = heading.textContent.trim();
    const card = heading.closest(".detail-card, .package-card, .service-card, .agency-img > .col-3");
    if (!card) return;

    let iconClass = "fa-sparkles";
    for (const [keyword, icon] of Object.entries(iconMap)) {
      if (text.toLowerCase().includes(keyword.toLowerCase())) {
        iconClass = icon;
        break;
      }
    }

    let iconHost = card.querySelector(".icon-wrap") || card.querySelector(".agency-img1") || card.querySelector("img")?.parentElement;
    if (iconHost && iconHost.classList.contains("icon-wrap")) {
      iconHost.innerHTML = `<i class="fa-solid ${iconClass}" aria-hidden="true"></i>`;
      iconHost.style.fontSize = "28px";
      iconHost.style.color = "#635bff";
    } else if (iconHost && iconHost.tagName !== "A") {
      const existingImage = iconHost.querySelector("img");
      if (existingImage && card.classList.contains("service-card")) existingImage.style.filter = "hue-rotate(7deg) saturate(.9)";
    }
  });

  const revealTargets = document.querySelectorAll(
    ".inner-hero .container, .funnel-step-card, .detail-card, .package-card, .blog-full-card, " +
    " .service-card, .agency-img > .col-3, .feature-box, .card, .card2, .grid-2 > *, .grid-3 > *, .grid-4 > *, " +
    ".section-heading, .report-preview-box, .form-panel"
  );

  revealTargets.forEach((target, index) => {
    target.classList.add("reveal-ready");
    target.style.transitionDelay = `${Math.min(index % 6, 5) * 70}ms`;
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px" });
    revealTargets.forEach((target) => revealObserver.observe(target));
  } else {
    revealTargets.forEach((target) => target.classList.add("visible"));
  }

  const tiltTargets = document.querySelectorAll(".detail-card, .package-card, .card, .service-card, .agency-img > .col-3");
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    tiltTargets.forEach((target) => {
      target.addEventListener("mousemove", (event) => {
        const rect = target.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        target.style.transform = `perspective(900px) rotateX(${y * -2.5}deg) rotateY(${x * 2.5}deg) translateY(-4px)`;
      });
      target.addEventListener("mouseleave", () => { target.style.transform = ""; });
    });
  }

  const topButton = document.createElement("button");
  topButton.className = "back-to-top";
  topButton.type = "button";
  topButton.setAttribute("aria-label", "Back to top");
  topButton.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
  document.body.appendChild(topButton);

  const updateTopButton = () => topButton.classList.toggle("show", window.scrollY > 520);
  window.addEventListener("scroll", updateTopButton, { passive: true });
  updateTopButton();
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const counters = document.querySelectorAll(".counter-per h2, .counter-item h2");
  counters.forEach((counter) => {
    const text = counter.textContent.trim();
    const match = text.match(/(\d+(?:\.\d)?)/);
    if (!match) return;
    const target = parseFloat(match[1]);
    const decimal = match[1].includes(".");
    counter.dataset.target = String(target);
    counter.dataset.decimal = String(decimal);
    counter.dataset.original = text;
  });

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const counter = entry.target;
        const target = parseFloat(counter.dataset.target);
        if (!Number.isFinite(target)) return;
        const decimal = counter.dataset.decimal === "true";
        const suffix = counter.dataset.original.replace(/\d+(?:\.\d)?/, "").trim();
        const startTime = performance.now();
        const duration = 900;
        const animate = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;
          counter.firstChild && (counter.firstChild.nodeValue = decimal ? value.toFixed(1) : Math.floor(value).toString());
          if (progress < 1) requestAnimationFrame(animate);
          else {
            counter.firstChild && (counter.firstChild.nodeValue = decimal ? target.toFixed(1) : String(Math.floor(target)));
          }
        };
        requestAnimationFrame(animate);
        counterObserver.unobserve(counter);
      });
    }, { threshold: 0.6 });

    counters.forEach((counter) => counter.dataset.target && counterObserver.observe(counter));
  }
});
