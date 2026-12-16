document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const navbar = document.querySelector(".navbar");

  if (header && navbar) {
    const toggle = document.createElement("button");
    toggle.className = "menu-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Open navigation menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    const drawer = document.createElement("nav");
    drawer.className = "mobile-drawer";
    drawer.setAttribute("aria-label", "Mobile navigation");

    navbar.querySelectorAll("a").forEach((link) => {
      const clone = document.createElement("a");
      clone.href = link.getAttribute("href") || "#";
      clone.textContent = link.textContent.trim();
      if (link.classList.contains("active-link") || location.pathname.endsWith(link.getAttribute("href") || "___")) clone.classList.add("active");
      drawer.appendChild(clone);
    });

    const auditLink = header.querySelector(".nav-btn a");
    if (auditLink) {
      const auditClone = document.createElement("a");
      auditClone.href = auditLink.getAttribute("href") || "#";
      auditClone.textContent = auditLink.textContent.trim();
      auditClone.className = "mobile-audit";
      drawer.appendChild(auditClone);
    }

    header.appendChild(toggle);
    document.body.appendChild(drawer);

    const closeMenu = () => {
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      document.body.classList.remove("menu-open");
    };

    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
      document.body.classList.toggle("menu-open", open);
    });

    drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 991) closeMenu(); });
  }

  const revealTargets = document.querySelectorAll(".detail-card, .package-card, .blog-full-card, .agency-img > .col-3, .grid-2 > *, .grid-3 > *, .grid-4 > *");
  revealTargets.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(18px)";
    element.style.transition = "opacity .45s ease, transform .45s ease";
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => { element.style.opacity = "1"; element.style.transform = "none"; });
  }
});
