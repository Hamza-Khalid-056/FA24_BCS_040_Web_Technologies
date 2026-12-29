// Hamburger menu (from Lab 2)
document.getElementById("menuToggle").addEventListener("click", function () {
  const open = document.getElementById("navLinks").classList.toggle("show");
  this.setAttribute("aria-expanded", open);
});
