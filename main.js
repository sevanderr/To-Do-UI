const menuToggle = document.querySelector(".menu-toggle");
const drawerClose = document.querySelector(".drawer-close");
const drawer = document.getElementById("drawer");
const drawerOverlay = document.getElementById("drawer-overlay");

function openDrawer() {
  drawer.classList.add("open");
  drawerOverlay.classList.add("active");
}

function closeDrawer() {
  drawer.classList.remove("open");
  drawerOverlay.classList.remove("active");
}

menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerOverlay.addEventListener("click", closeDrawer);
