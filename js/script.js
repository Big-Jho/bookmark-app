const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
const accordions = document.querySelectorAll(".accordion");
const mobileMenu = document.getElementById("mobile-menu");
const navHam = document.querySelector("#navbar .hamburger");
const mobileHam = document.querySelector("#mobile-menu .hamburger");

class Accordion {
  constructor(accordion) {
    this.controller = accordion.querySelector(".accordion-controller");
    this.question = accordion.querySelector(".accordion-question");
    this.answer = accordion.querySelector(".accordion-answer");

    accordion.addEventListener("click", () => {
      // close all accordion
      document.querySelectorAll(".accordion").forEach((acc) => {
        acc
          .querySelector(".accordion-controller")
          .classList.contains("rotate") &&
          acc.querySelector(".accordion-controller").classList.remove("rotate");

        acc
          .querySelector(".accordion-question")
          .classList.contains("text-softred") &&
          acc
            .querySelector(".accordion-question")
            .classList.remove("text-softred");

        !acc
          .querySelector(".accordion-question")
          .classList.contains("text-gray-500") &&
          acc
            .querySelector(".accordion-question")
            .classList.add("text-gray-500");

        !acc.querySelector(".accordion-answer").classList.contains("hidden") &&
          acc.querySelector(".accordion-answer").classList.add("hidden");
      });

      // toggle the clicked accordion
      this.question.classList.toggle("text-gray-500");
      this.question.classList.toggle("text-softred");
      this.controller.classList.toggle("rotate");
      this.answer.classList.toggle("hidden");
    });
  }
}

navHam.addEventListener("click", () => {
  navHam.classList.toggle("open");
  mobileHam.classList.toggle("open");
  mobileMenu.classList.toggle("opacity-100");
  mobileMenu.classList.toggle("opacity-0");
  mobileMenu.classList.toggle("bringFront");
  mobileMenu.classList.toggle("-z-40");
});

mobileHam.addEventListener("click", () => {
  navHam.classList.toggle("open");
  mobileHam.classList.toggle("open");
  mobileMenu.classList.toggle("opacity-100");
  mobileMenu.classList.toggle("opacity-0");
  mobileMenu.classList.toggle("bringFront");
  mobileMenu.classList.toggle("-z-40");
});

accordions.forEach((acc) => {
  const accordion = new Accordion(acc);
});

tabs.forEach((tab) =>
  tab.addEventListener("click", (e) => {
    // Deactivate all tabs
    tabs.forEach((btn) => btn.children[0].classList.remove("border-b-4"));

    // Activate the current tab
    e.target.classList.add("border-b-4");

    // Remove all Panels
    panels.forEach((panel) => panel.classList.add("hidden"));

    // Activate the right panel
    const classString = e.target.getAttribute("data-target");

    panels.forEach((panel) => {
      panel.classList.contains(classString) && panel.classList.remove("hidden");
    });
  }),
);
