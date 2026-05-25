// === MENÚ MÓVIL ===
const botonMenu = document.querySelector('.boton-menu');
const menuMovil = document.querySelector('.menu-movil');

botonMenu.addEventListener('click', () => {
    menuMovil.classList.toggle('activo');
    botonMenu.innerHTML = menuMovil.classList.contains('activo') ? 
        '<i class="fa fa-times"></i>' : '<i class="fa fa-bars"></i>';
});

// === ANIMACIONES AL HACER SCROLL ===
const elementosAnimar = document.querySelectorAll('.animar');

const mostrar = () => {
    elementosAnimar.forEach(elemento => {
        const arriba = elemento.getBoundingClientRect().top;
        const pantalla = window.innerHeight - 100;

        if (arriba < pantalla) {
            elemento.classList.add('activo-animar');
        }
    });
};

window.addEventListener('scroll', mostrar);
window.addEventListener('load', mostrar);