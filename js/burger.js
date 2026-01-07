

const burger = document.querySelector(".burger");
const list = document.querySelector(".navbar__content-block");

burger.addEventListener("click", () => {
    list.classList.toggle("show");
});