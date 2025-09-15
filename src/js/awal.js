const hamburger = document.querySelector("nav i");
const popup = document.querySelector(".popup");

document.addEventListener("click", (e) => {
  if (hamburger.contains(e.target)) {
    popup.classList.toggle("clicked");
  } else if (!hamburger.contains(e.target) && !popup.contains(e.target)) {
    popup.classList.remove("clicked");
  }
});
