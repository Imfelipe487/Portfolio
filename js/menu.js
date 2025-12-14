// Selecciona el div que quieres modificar
const targetDiv = document.querySelector('.work-experience:nth-child(3) .vertical-left-line');
console.log(targetDiv);

document.addEventListener('DOMContentLoaded', function () {
    const menuToggle = document.getElementById('panel-btn');
    const menu = document.getElementById('nav');

    menuToggle.addEventListener('click', function () {
        menu.classList.toggle('visible');
        menuToggle.classList.toggle('is-active');
    });
});


