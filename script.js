// menu mobile
const menuMobile = document.getElementById("menuMobile");
const navLinks = document.getElementById("navLinks");
// Seleciona todos os links de dentro do menu
const links = navLinks.querySelectorAll("a");

// Abre e fecha o menu ao clicar no botão hambúrguer
menuMobile.addEventListener("click", () => {
  document.body.classList.toggle("change");
});
// Fecha o menu ao clicar em qualquer link
links.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("change");
  });
});
// menu mobile

// btn dark mode
const chk = document.getElementById("chk");
chk.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
// btn dark mode

// slide de carrossel
const imgs = document.getElementById("img");
const img = document.querySelectorAll("#img img");
const inputradios = document.querySelectorAll(".radio");
let idx = 0;

inputradios.forEach((radio, index) => {
  radio.addEventListener("click", () => {
    idx = index;
    imgs.style.transform = `translateX(${-idx * 100}%)`;
  });
});

function slide() {
  idx++;
  if (idx > img.length - 1) {
    idx = 0;
  }
  imgs.style.transform = `translateX(${-idx * 100}%)`;
  inputradios[idx].checked = true;
}

setInterval(slide, 3000);
// slide de carrossel
