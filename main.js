
const menu = document.querySelector("#menu");
const navigation = document.querySelector("nav");

function responsiveMenu() {
  if (window.innerWidth <= 740) {
    navigation.classList.add("invisible");
  } else {
    navigation.classList.remove("invisible");
  }
}

responsiveMenu();

window.addEventListener("resize", responsiveMenu);

menu.addEventListener("click", () => {
  navigation.classList.toggle("invisible");
});

  
const theme = document.querySelector("#theme")
const sombre = document.querySelector(".sombre")
const clair = document.querySelector(".clair")

let mode = localStorage.getItem("theme")

if (mode === "dark"){
  document.body.classList.remove("dark")
} else {
  document.body.classList.add("dark") 
}

  
function change_icone(){
  const s = document.body.classList.contains("dark")
  clair.style.display = s ? "none" : "inline"
  sombre.style.display = s ? "inline" : "none"
}
change_icone()

theme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
  change_icone();
})