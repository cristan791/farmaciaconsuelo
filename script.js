document.addEventListener("DOMContentLoaded", () => {


  const clienteNombre = document.getElementById("clienteNombre");
  const clienteDescripcion = document.getElementById("clienteDescripcion");
  const agregarCliente = document.getElementById("agregarCliente");
  const tablaClientes = document.querySelector("#tablaClientes tbody");
  const selectClientes = document.getElementById("recetaCliente");
  let clientes = [];

  agregarCliente.addEventListener("click", () => {
    const nombre = clienteNombre.value.trim();
    const descripcion = clienteDescripcion.value.trim();
    if (!nombre) return alert("Ingrese el nombre del cliente");

    clientes.push({ nombre, descripcion });
    actualizarClientes();
    clienteNombre.value = "";
    clienteDescripcion.value = "";
  });

  function actualizarClientes() {
    tablaClientes.innerHTML = "";
    selectClientes.innerHTML = '<option value="">Seleccione un cliente</option>';
    clientes.forEach((c, i) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${i + 1}</td>
        <td>${c.nombre}</td>
        <td>${c.descripcion}</td>
        <td><button class="btn-danger" onclick="eliminarCliente(${i})">Eliminar</button></td>
      `;
      tablaClientes.appendChild(fila);

      const opcion = document.createElement("option");
      opcion.value = c.nombre;
      opcion.textContent = c.nombre;
      selectClientes.appendChild(opcion);
    });
  }

  window.eliminarCliente = (i) => {
    if (confirm("¿Eliminar cliente?")) {
      clientes.splice(i, 1);
      actualizarClientes();
    }
  };

  const recetaTitulo = document.getElementById("recetaTitulo");
  const recetaDescripcion = document.getElementById("recetaDescripcion");
  const recetaCliente = document.getElementById("recetaCliente");
  const agregarReceta = document.getElementById("agregarReceta");
  const tablaRecetas = document.querySelector("#tablaRecetas tbody");
  let recetas = [];

  agregarReceta.addEventListener("click", () => {
    const titulo = recetaTitulo.value.trim();
    const descripcion = recetaDescripcion.value.trim();
    const cliente = recetaCliente.value.trim();

    if (!titulo || !cliente) return alert("Complete todos los campos de la receta");

    recetas.push({ titulo, descripcion, cliente });
    actualizarRecetas();
    recetaTitulo.value = "";
    recetaDescripcion.value = "";
    recetaCliente.value = "";
  });

  function actualizarRecetas() {
    tablaRecetas.innerHTML = "";
    recetas.forEach((r, i) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${i + 1}</td>
        <td>${r.titulo}</td>
        <td>${r.descripcion}</td>
        <td>${r.cliente}</td>
        <td><button class="btn-danger" onclick="eliminarReceta(${i})">Eliminar</button></td>
      `;
      tablaRecetas.appendChild(fila);
    });
  }

  window.eliminarReceta = (i) => {
    if (confirm("¿Eliminar receta?")) {
      recetas.splice(i, 1);
      actualizarRecetas();
    }
  };

  const form = document.getElementById("productoForm");
  const tablaProductos = document.querySelector("#tablaProductos tbody");
  let productos = [];

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const codigo = document.getElementById("codigo").value;
    const precio = document.getElementById("precio").value;
    const cantidad = document.getElementById("cantidad").value;
    const vencimiento = document.getElementById("vencimiento").value;

    if (!nombre || !codigo || !precio || !cantidad || !vencimiento) {
      alert("Complete todos los campos del producto");
      return;
    }

    productos.push({ nombre, codigo, precio, cantidad, vencimiento });
    actualizarProductos();
    form.reset();
  });

  function actualizarProductos() {
    tablaProductos.innerHTML = "";
    productos.forEach((p, i) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${p.nombre}</td>
        <td>${p.codigo}</td>
        <td>Bs ${p.precio}</td>
        <td>${p.cantidad}</td>
        <td>${p.vencimiento}</td>
        <td><button class="btn-danger" onclick="eliminarProducto(${i})">Eliminar</button></td>
      `;
      tablaProductos.appendChild(fila);
    });
  }

  window.eliminarProducto = (i) => {
    if (confirm("¿Eliminar producto?")) {
      productos.splice(i, 1);
      actualizarProductos();
    }
  };

  document.querySelectorAll(".faq-title").forEach(btn => {
    btn.addEventListener("click", () => {
      const content = btn.nextElementSibling;
      content.style.display = content.style.display === "block" ? "none" : "block";
    });
  });

});
