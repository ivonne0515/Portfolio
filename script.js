// Menú responsive
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
});


// Animación de roles
const roles = ["Frontend Developer", "UX/UI", "3D Artist"];
let index = 0;

function changeRole() {
  document.getElementById("animated-role").textContent = roles[index];
  document.getElementById("animated-role-about").textContent = roles[index];
  index = (index + 1) % roles.length;
}
setInterval(changeRole, 2000);

gsap.from(".logo", {
    duration: 1.2,
    y: -40,
    opacity: 0,
    ease: "back.out(1.7)"
  });
  gsap.from(".navbar a", {
    duration: 1,
    y: -20,
    opacity: 0,
    stagger: 0.2,
    delay: 0.5
  });
  
  const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
document.addEventListener("DOMContentLoaded", function () {
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let index = 0;
  
    nextBtn.addEventListener('click', () => {
      index = (index + 1) % track.children.length;
      track.style.transform = `translateX(-${index * 100}%)`;
    });
  
    prevBtn.addEventListener('click', () => {
      index = (index - 1 + track.children.length) % track.children.length;
      track.style.transform = `translateX(-${index * 100}%)`;
    });
  });
  const titles = [
    '3D Modeling',
    '3D Side View',
    'Web UI'
  ];
  
  const descriptions = [
    'Base render of an architectural model.',
    'Detailed lateral render of the 3D model.',
    'Design prototype for an interactive website.'
  ];
  
  const titleEl = document.getElementById('project-title');
  const descEl = document.getElementById('project-description');
  
  var TrandingSlider = new Swiper('.tranding-slider', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    slidesPerView: 'auto',
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 2.5,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    on: {
      slideChange: function () {
        const realIndex = this.realIndex;
        titleEl.textContent = titles[realIndex];
        descEl.textContent = descriptions[realIndex];
      }
    }
  });
  
  