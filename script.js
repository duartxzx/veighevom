let navLinks = document.querySelectorAll(".carousel .nav-link");
let slides = document.querySelectorAll(".carousel .slides img");
let overlays = document.querySelectorAll(".carousel .bar");
let maxZIndex = navLinks.length;
let easeInOutQuart = "cubic-bezier(0.77, 0, 0.175, 1)";

// Espera o carregamento do conteúdo e então remove a tela de carregamento
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Detecta o scroll para fazer desaparecer a tela de carregamento gradualmente
window.addEventListener("scroll", () => {
  const loadingScreen = document.querySelector(".loading-screen");
  const scrollY = window.scrollY;
  
  let opacity = 1 - scrollY / 500;  // Controla a velocidade com que desaparece
  opacity = opacity < 0 ? 0 : opacity;  // Evita que a opacidade fique negativa
  
  loadingScreen.style.opacity = opacity;
});

// Make the first slide active initially
slides[0].classList.add("active");
navLinks[0].classList.add("active");

// Keep track of ongoing animations to prevent conflicts
let isAnimating = false;

navLinks.forEach((navLink, activeIndex) => {
  overlays[activeIndex].style.zIndex = `${navLinks.length - activeIndex}`;
  
  navLink.addEventListener("click", (e) => {
    e.preventDefault(); // Impede o comportamento padrão do link (não vai para o topo)

    if (isAnimating) return; // Prevent new click if animation is running

    isAnimating = true; // Prevent multiple animations at the same time

    // Remove active class from all nav links
    navLinks.forEach(link => link.classList.remove("active"));
    navLink.classList.add("active");

    // Fade out the current active slide
    let currentSlide = document.querySelector(".carousel .slides img.active");
    let slideFadeOut = currentSlide.animate(
      [
        { transform: "translateX(0)", opacity: 1 },
        { transform: "translateX(5%)", opacity: 0 }
      ],
      {
        duration: 600,
        easing: "ease-in",
        fill: "forwards"
      }
    );

    slideFadeOut.onfinish = () => {
      // Remove active class from all slides
      slides.forEach(slide => slide.classList.remove("active"));
      
      // Set the active slide
      let activeSlide = slides[activeIndex];
      activeSlide.classList.add("active");
      
      // Slide fade-in animation
      activeSlide.animate(
        [
          { transform: "translateX(-5%)", opacity: 0 },
          { transform: "translateX(0)", opacity: 1 }
        ],
        { duration: 600, easing: "ease-out", fill: "forwards" }
      );
    };

    // Update overlay z-index
    maxZIndex += 1;
    let activeOverlay = overlays[activeIndex];
    activeOverlay.style.zIndex = `${maxZIndex}`;
    
    // Overlay animation
    activeOverlay.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 1200, fill: "forwards", easing: easeInOutQuart }
    );

    // Mark animation as complete once everything is done
    setTimeout(() => {
      isAnimating = false;
    }, 1200); // Match this timeout with the duration of your longest animation (overlay animation)
  });
});
