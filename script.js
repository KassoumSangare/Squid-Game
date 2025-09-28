const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

// clic sur le burger
menuToggle.addEventListener('click', () => {
  menu.classList.toggle('responsive');
  menu.classList.toggle('active'); // pour le slide
  menuToggle.classList.toggle('active'); // pour le X
});

// fermer le menu quand on clique sur un lien
document.querySelectorAll('.menu li a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('responsive', 'active');
    menuToggle.classList.remove('active');
  });
});
