const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});




// header container
ScrollReveal().reveal(".header__container p");

ScrollReveal().reveal(".header__container h1", {
  delay: 500,
});


// about container
ScrollReveal().reveal(".about__image img", {
  origin: "left",
});



ScrollReveal().reveal(".about__content .section__subheader", {
  
  delay: 500,
});

ScrollReveal().reveal(".about__content .section__header", {
  
  delay: 1000,
});

ScrollReveal().reveal(".about__content .section__description", {
  delay: 1500,
});

ScrollReveal().reveal(".about__btn", {
  
  delay: 2000,
});



// room container
ScrollReveal().reveal(".room__card", {
  interval: 500,
});



// service container
ScrollReveal().reveal(".service__list li", {
  interval: 500,
  origin: "right",
});