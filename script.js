// ===============================
// CARRUSEL DE PRODUCTOS
// ===============================

const productos = [
  "🥭 Mermelada de mango",
  "🥭 Chamoy de mango",
  "🥭 Dulces de mango",
  "🥭 Paletas de mango"
];

let i = 0;

function mostrarProductos() {
  const contenedor = document.getElementById("carrusel");

  if (!contenedor) return;

  contenedor.style.opacity = 0;

  setTimeout(() => {
    contenedor.innerHTML = productos[i];
    contenedor.style.opacity = 1;

    i++;

    if (i >= productos.length) {
      i = 0;
    }
  }, 300);
}

/* Carrusel automático */
setInterval(mostrarProductos, 2500);

/* =============================== */
/* INICIO DE LA PÁGINA */
/* =============================== */

window.onload = function () {
  mostrarProductos();

  // ===============================
  // CAMBIO DE IMAGEN
  // ===============================

  const boton = document.getElementById("btnCambiarImagen");
  const imagen = document.getElementById("imagenCambiante");

  // Tus imágenes
  const imagen1 = "preparacion.jpeg";
  const imagen2 = "mermelada.jpeg";

  let imagenActual = 1;

  if (boton && imagen) {

    boton.addEventListener("click", () => {

      if (imagenActual === 1) {
        imagen.src = imagen2;
        imagenActual = 2;
      } else {
        imagen.src = imagen1;
        imagenActual = 1;
      }

      // Animación del botón
      boton.classList.add("presionado");

      setTimeout(() => {
        boton.classList.remove("presionado");
      }, 200);

    });

  }
};