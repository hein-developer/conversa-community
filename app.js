let menu = document.getElementById("menu");
let drop = document.getElementById("drop");
let navBar = document.getElementById("drop2");
let cross = document.getElementById("cross");
let home_bg = document.getElementById("home_bg");
let about_us = document.getElementById("about");
let events = document.getElementById("events");
let contact_us = document.getElementById("contact_us");
let home2 = document.getElementById("home2");
let about_us2 = document.getElementById("about_us");
let events2 = document.getElementById("events2");
let contact_us2 = document.getElementById("contact_us2");
let volunteer = document.getElementById("volunteer");
let volunteer2 = document.getElementById("volunteer2")

home2.addEventListener("click", () =>{
  home2.classList.add("under_line");
  if(about_us2.classList.contains("under_line") || volunteer2.classList.contains("under_line") || events2.classList.contains("under_line") || contact_us2.classList.contains("under_line")){
    about_us2.classList.remove("under_line");
    events2.classList.remove("under_line");
    contact_us2.classList.remove("under_line");
    volunteer2.classList.remove("under_line");
  }
})

volunteer2.addEventListener("click", () =>{
  volunteer2.classList.add("under_line");
  if(about_us2.classList.contains("under_line") || home2.classList.contains("under_line") || events2.classList.contains("under_line") || contact_us2.classList.contains("under_line")){
    about_us2.classList.remove("under_line");
    events2.classList.remove("under_line");
    contact_us2.classList.remove("under_line");
    home2.classList.remove("under_line");
  }
})

about_us2.addEventListener("click", () =>{
  about_us2.classList.add("under_line");
  if(home2.classList.contains("under_line") || volunteer2.classList.contains("under_line") || events2.classList.contains("under_line") || contact_us2.classList.contains("under_line")){
    home2.classList.remove("under_line");
    events2.classList.remove("under_line");
    contact_us2.classList.remove("under_line");
    volunteer2.classList.remove("under_line");
  }
})

events2.addEventListener("click", () =>{
  events2.classList.add("under_line");
  if(home2.classList.contains("under_line") || volunteer2.classList.contains("under_line") ||  about_us2.classList.contains("under_line") || contact_us2.classList.contains("under_line")){
    home2.classList.remove("under_line");
    about_us2.classList.remove("under_line");
    contact_us2.classList.remove("under_line");
    volunteer2.classList.remove("under_line");
  }
})

contact_us2.addEventListener("click", () =>{
  contact_us2.classList.add("under_line");
  if(home2.classList.contains("under_line") || events2.classList.contains("under_line") || about_us2.classList.contains("under_line")){
    home2.classList.remove("under_line");
    events2.classList.remove("under_line");
    about_us2.classList.remove("under_line");
    volunteer2.classList.remove("under_line");
  }
})

home_bg.addEventListener("click", () => {
  home_bg.classList.add("background");
  if(about_us.classList.contains("background")){
    about_us.classList.remove("background");
  }
  if(events.classList.contains("background")){
    events.classList.remove("background");
  }
  if(contact_us.classList.contains("background")){
    contact_us.classList.remove("background");
  }
  if(volunteer.classList.contains("background")){
    volunteer.classList.remove("background");
  }
})
 
about_us.addEventListener("click", () => {
  about_us.classList.add("background");
  if(home_bg.classList.contains("background")){
    home_bg.classList.remove("background");
  }
  if(events.classList.contains("background")){
    events.classList.remove("background");
  }
  if(contact_us.classList.contains("background")){
    contact_us.classList.remove("background");
  }
  if(volunteer.classList.contains("background")){
    volunteer.classList.remove("background");
  }
})

events.addEventListener("click", () => {
  events.classList.add("background");
  if(home_bg.classList.contains("background")){
    home_bg.classList.remove("background");
  }
  if(about_us.classList.contains("background")){
    about_us.classList.remove("background");
  }
  if(contact_us.classList.contains("background")){
    contact_us.classList.remove("background");
  }
  if(volunteer.classList.contains("background")){
    volunteer.classList.remove("background");
  }
})

contact_us.addEventListener("click", () => {
  contact_us.classList.add("background");
  if(home_bg.classList.contains("background")){
    home_bg.classList.remove("background");
  }
  if(events.classList.contains("background")){
    events.classList.remove("background");
  }
  if(about_us.classList.contains("background")){
    about_us.classList.remove("background");
  }
  if(volunteer.classList.contains("background")){
    volunteer.classList.remove("background");
  }
})

volunteer.addEventListener("click", () => {
  volunteer.classList.add("background");
  if(home_bg.classList.contains("background")){
    home_bg.classList.remove("background");
  }
  if(events.classList.contains("background")){
    events.classList.remove("background");
  }
  if(about_us.classList.contains("background")){
    about_us.classList.remove("background");
  }
  if(contact_us.classList.contains("background")){
    contact_us.classList.remove("background");
  }
})

const menuBackdrop = document.getElementById("menuBackdrop");

function setMobileMenuOpen(isOpen) {
  navBar.classList.toggle("is-open", isOpen);
  navBar.setAttribute("aria-hidden", String(!isOpen));
  menu.setAttribute("aria-expanded", String(isOpen));
  document.documentElement.classList.toggle("mobile-menu-open", isOpen);
  document.body.classList.toggle("mobile-menu-open", isOpen);

  if (isOpen) {
    cross.focus();
  } else {
    menu.focus();
  }
}

menu.addEventListener("click", () => setMobileMenuOpen(true));
cross.addEventListener("click", () => setMobileMenuOpen(false));
menuBackdrop.addEventListener("click", () => setMobileMenuOpen(false));

navBar.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMobileMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (!navBar.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    event.preventDefault();
    setMobileMenuOpen(false);
    return;
  }

  if (event.key !== "Tab") {
    return;
  }

  const focusableItems = navBar.querySelectorAll(
    ".mobile-menu-panel a[href], .mobile-menu-panel button:not([disabled])"
  );
  const firstItem = focusableItems[0];
  const lastItem = focusableItems[focusableItems.length - 1];

  if (event.shiftKey && document.activeElement === firstItem) {
    event.preventDefault();
    lastItem.focus();
  } else if (!event.shiftKey && document.activeElement === lastItem) {
    event.preventDefault();
    firstItem.focus();
  }
});

const revealTargets = document.querySelectorAll(
  "main > header, main > nav, main > section, main article, main figure, " +
  "#home > div > div > div, #about-us > div > h2, #about-us > div > h3, " +
  "#about-us > div > div, #about-us > div > div > div, #about-us > p.under_line, " +
  "#about-us > .flex > div, body > div > section > div > p, " +
  "body > div > section > div > div > div"
);

if (
  revealTargets.length > 0 &&
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  document.documentElement.classList.add("motion-enabled");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "180px 0px 180px 0px" }
  );

  revealTargets.forEach((target) => {
    const siblingIndex = Array.prototype.indexOf.call(
      target.parentElement.children,
      target
    );
    target.style.setProperty(
      "--reveal-delay",
      `${(siblingIndex % 4) * 70}ms`
    );
    target.classList.add("reveal-item");
    revealObserver.observe(target);
  });
}

const photoLightbox = document.getElementById("photoLightbox");

if (photoLightbox) {
  const photoLightboxImage = document.getElementById("photoLightboxImage");
  const closePhotoLightbox = document.getElementById("closePhotoLightbox");

  document
    .querySelectorAll("main article img, main figure img")
    .forEach((image) => {
      let trigger = image.closest(".photo-lightbox-trigger");

      if (!trigger) {
        trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "photo-lightbox-trigger";
        trigger.setAttribute(
          "aria-label",
          `View ${image.alt || "photo"} larger`
        );
        image.parentNode.insertBefore(trigger, image);
        trigger.appendChild(image);

        const hint = document.createElement("span");
        hint.className = "photo-lightbox-hint";
        hint.setAttribute("aria-hidden", "true");
        hint.textContent = "View larger";
        trigger.appendChild(hint);
      }

      trigger.dataset.lightboxSrc = image.getAttribute("src");
      trigger.dataset.lightboxAlt = image.alt;
      trigger.addEventListener("click", () => {
        photoLightboxImage.src = trigger.dataset.lightboxSrc;
        photoLightboxImage.alt = trigger.dataset.lightboxAlt;
        photoLightbox.showModal();
      });
    });

  closePhotoLightbox.addEventListener("click", () => {
    photoLightbox.close();
  });

  photoLightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && photoLightbox.open) {
      event.preventDefault();
      photoLightbox.close();
    }
  });

  photoLightbox.addEventListener("click", (event) => {
    if (event.target === photoLightbox) {
      photoLightbox.close();
    }
  });

  photoLightbox.addEventListener("close", () => {
    photoLightboxImage.removeAttribute("src");
    photoLightboxImage.alt = "";
  });
}

