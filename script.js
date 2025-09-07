const form = document.getElementById("formulario");
const publicaciones = document.getElementById("publicaciones");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const ubicacion = document.getElementById("ubicacion").value;
  const descripcion = document.getElementById("descripcion").value;

  const div = document.createElement("div");
  div.className = "publicacion";
  div.innerHTML = `
    <strong>${nombre}</strong><br>
    <em>${ubicacion}</em><br>
    <p>${descripcion}</p>
  `;

  publicaciones.prepend(div);

  // Limpia el formulario
  form.reset();
});
