let body = document.querySelector("body");
let footer_degrader = document.querySelector("#degrader");


let mode_nj = document.querySelector("#mode-n_j");
let btn_nav_inactif = document.querySelector("#inactif");

let actif_nj = 0;
mode_nj.addEventListener("click", function() {
    if (actif_nj == 0) {
    mode_nj.textContent = "☀️";

    body.style.backgroundColor = "black";
    body.style.color = "white";
    btn_nav_inactif.style.color = "white";
    footer_degrader.style.background = "linear-gradient(to bottom, black, rgb(0, 36, 77)";

    actif_nj = 1;
    } else {
    mode_nj.textContent = "🌙";

    body.style.backgroundColor = "white";
    body.style.color = "black";
    btn_nav_inactif.style.color = "black";
    footer_degrader.style.background = "linear-gradient(to bottom, white, rgb(0, 36, 77))";

    actif_nj = 0;
}
});