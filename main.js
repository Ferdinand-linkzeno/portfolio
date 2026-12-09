
// MENU RESPONSIVE

const menu = document.querySelector("#menu");
const navigation = document.querySelector("nav");

function responsiveMenu() {
  if (window.innerWidth <= 740) {
    navigation.classList.add("invisible");
    menu.setAttribute("aria-expanded", "false");
  } else {
    navigation.classList.remove("invisible");
    menu.setAttribute("aria-expanded", "true");
  }
}

responsiveMenu();

window.addEventListener("resize", responsiveMenu);

menu.addEventListener("click", () => {
  navigation.classList.toggle("invisible");

  const ouvert = !navigation.classList.contains("invisible");
  menu.setAttribute("aria-expanded", ouvert);
});

// Fermer le menu après avoir choisi une section

navigation.querySelectorAll("a").forEach(lien => {
  lien.addEventListener("click", () => {
    if (window.innerWidth <= 740) {
      navigation.classList.add("invisible");
      menu.setAttribute("aria-expanded", "false");
    }
  });
});


// MODE SOMBRE / CLAIR

const theme = document.querySelector("#theme");
const sombre = document.querySelector(".sombre");
const clair = document.querySelector(".clair");

const mode = localStorage.getItem("theme");

if (mode === "light") {
  document.body.classList.add("light");
}

function change_icone() {
  const estClair = document.body.classList.contains("light");

  clair.style.display = estClair ? "none" : "inline";
  sombre.style.display = estClair ? "inline" : "none";
}

change_icone();

theme.addEventListener("click", () => {
  document.body.classList.toggle("light");

  const estClair = document.body.classList.contains("light");

  localStorage.setItem("theme", estClair ? "light" : "dark");

  change_icone();
});
