const container = document.getElementById("container");
const card = document.getElementById("card").outerHTML;
const navIcon = document.getElementById("nav-icon");
const overlay = document.getElementById("overlay");
const drawer = document.getElementById("drawer");
let cardList = "";

navIcon.addEventListener("click", openDrawer);
overlay.addEventListener("click", menuHiiden);
// function
function makeProducts() {
  for (let i = 0; i < 6; i++) {
    cardList += card;
  }

  container.innerHTML = cardList;
}

function openDrawer() {
  // show ovwerlay
  checkOverlay();
  // show drawer
  drawerCheck();
}

function checkOverlay() {
  if (overlay.ariaHidden === "true") {
    overlay.ariaHidden = "false";
    overlay.classList.replace("hidden", "block");
    // animation
    setTimeout(() => {
      overlay.classList.replace("opacity-0", "opacity-100");
    }, 100);
    return;
  }
  if (overlay.ariaHidden === "false") {
    overlay.ariaHidden = "true";

    // animation
    overlay.classList.replace("opacity-100", "opacity-0");
    setTimeout(() => {
      overlay.classList.replace("block", "hidden");
    }, 100);
    return;
  }
}

function drawerCheck() {
  console.log("first");
  if (drawer.ariaHidden === "true") {
    drawer.ariaHidden = "false";
    setTimeout(() => {
      drawer.classList.replace("-top-full", "top-13");
    }, 130);
    return;
  }
  if (drawer.ariaHidden === "false") {
    drawer.ariaHidden = "true";

    drawer.classList.replace("top-13", "-top-full");

    return;
  }
}

function menuHiiden() {
  checkOverlay();
  drawerCheck();
}

document.addEventListener("DOMContentLoaded", () => {
  makeProducts();
});
