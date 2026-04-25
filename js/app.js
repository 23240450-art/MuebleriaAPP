let carrito = [];

const productosBase = [

    { id:1, nombre:"Cama Roble Elegance", precio:6000, img:"img/camas/camas1.png" },

    { id:2, nombre:"Base Rústica Funcional", precio:6200, img:"img/camas/camas2.png" },

    { id:3, nombre:"Cama Imperial Tallada", precio:6500, img:"img/camas/camas3.png" },

    { id:4, nombre:"Cama Luna Orgánica", precio:6800, img:"img/camas/camas4.png" },

    { id:5, nombre:"Cama Aura Moderna", precio:7000, img:"img/camas/camas5.png" },



    { id:6, nombre:"Escritorio Executive Glass Pro”", precio:4000, img:"img/escritorios/escritorio1.png" },

    { id:7, nombre:"Escritorio Minimal Wood Line", precio:4200, img:"img/escritorios/escritorio2.png" },

    { id:8, nombre:"Escritorio WorkStation L Pro", precio:4500, img:"img/escritorios/escritorio3.png" },

    { id:9, nombre:"Escritorio Ejecutivo Prestige", precio:4700, img:"img/escritorios/escritorio4.png" },

    { id:10, nombre:"Escritorio Urban Office", precio:5000, img:"img/escritorios/escritorio5.png" },



    { id:11, nombre:"Mesa Verona Mármol", precio:3000, img:"img/mesas/mesas1.png" },

    { id:12, nombre:"Comedor Harmony 6P", precio:3200, img:"img/mesas/mesas2.png" },

    { id:13, nombre:"Mesa Nórdica Cross", precio:3500, img:"img/mesas/mesas3.png" },

    { id:14, nombre:"Mesa Imperial Clásica", precio:3700, img:"img/mesas/mesas4.png" },

    { id:15, nombre:"Mesa Nova Minimal", precio:4000, img:"img/mesas/mesas5.png" },



    { id:16, nombre:"Silla Nordic Comfort", precio:1500, img:"img/sillas/sillas1.png" },

    { id:17, nombre:"Silla Roble Classic", precio:1700, img:"img/sillas/sillas2.png" },

    { id:18, nombre:"Silla Curve Design", precio:1800, img:"img/sillas/sillas3.png" },

    { id:19, nombre:"Silla Natural Soft", precio:2000, img:"img/sillas/sillas4.png" },

    { id:20, nombre:"Sillón Royal Deluxe", precio:2200, img:"img/sillas/sillas5.png" },

    { id:21, nombre:"Sillón Retro Nordic", precio:2900, img:"img/sillas/sillas3.webp" }


];

// 🔁 OBTENER PRODUCTOS (base + admin)
function obtenerProductos(){
  let guardados = JSON.parse(localStorage.getItem("productos"));

  if(!guardados || guardados.length === 0){
    localStorage.setItem("productos", JSON.stringify(productosBase));
    return productosBase;
  }

  return guardados;
}

// 🔐 LOGIN
function login(){
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  let usuario = usuarios.find(u => 
    u.correo === correo.value && u.password === password.value
  );

  if(!usuario){
    alert("Datos incorrectos");
    return;
  }

  localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

  if(usuario.rol === "admin"){
    location.href = "admin.html";
  } else {
    location.href = "catalogo.html";
  }
}

// 📝 REGISTRO
function registrar(){

  let usuario = {
    nombre: document.getElementById("nombre").value,
    correo: document.getElementById("correo").value,
    password: document.getElementById("password").value,
    telefono: document.getElementById("telefono").value,
    rol: "cliente" // 👈 SIEMPRE cliente
  };

  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  usuarios.push(usuario);

  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  alert("Registro exitoso");
  location.href = "login.html";
}

// 🔒 SEGURIDAD
function verificarAdmin(){
  let u = JSON.parse(localStorage.getItem("usuarioActivo"));
  if(!u || u.rol !== "admin"){
    location.href = "login.html";
  }
}

function verificarSesion(){
  let u = JSON.parse(localStorage.getItem("usuarioActivo"));
  if(!u){
    location.href = "login.html";
  }
}

// 🚪 LOGOUT
function logout(){
  localStorage.removeItem("usuarioActivo");
  location.href = "login.html";
}
function cargarProductos(){

  let productos = obtenerProductos();
  let cont = document.getElementById("productos");

  let usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

  cont.innerHTML = "";

  productos.forEach(p => {

    let stockHTML = "";

    if(usuario && usuario.rol === "admin"){
      stockHTML = p.stock === null 
        ? `<p>Disponibles: Ilimitado</p>`
        : `<p>Disponibles: ${p.stock}</p>`;
    }

    cont.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.nombre}</h3>
        <p>$${p.precio}</p>
        ${stockHTML}
        <button onclick='agregarCarrito(${JSON.stringify(p)})'>
          Agregar a cotización
        </button>
      </div>
    `;
  });
}function agregarCarrito(p){

  let productos = obtenerProductos();
  let index = productos.findIndex(x => x.id === p.id);

  // control de stock
  if(productos[index].stock !== null){

    if(productos[index].stock <= 0){
      alert("Sin stock");
      return;
    }

    productos[index].stock--;
  }

  // 👇 ESTA LÍNEA ES LA CLAVE
  carrito.push(p);

  localStorage.setItem("productos", JSON.stringify(productos));

  mostrarCarrito();
  cargarProductos();
}
function eliminarProducto(i){
  carrito.splice(i,1);
  mostrarCarrito();
}
function mostrarCarrito(){

  let lista = document.getElementById("carrito");

  if(!lista) return;

  lista.innerHTML = "";

  let total = 0;

  carrito.forEach((p, i) => {

    total += p.precio;

   lista.innerHTML += `
  <div style="display:flex; justify-content:space-between;">
    <span>${p.nombre} - $${p.precio}</span>
    <button onclick="eliminarProducto(${i})">❌</button>
  </div>
`;
  });

  lista.innerHTML += `<h3>Total: $${total}</h3>`;
}
function buscarProducto(){

  let texto = document.getElementById("busqueda").value.toLowerCase();

  let productos = obtenerProductos();
  let cont = document.getElementById("productos");

  cont.innerHTML = "";

  productos
    .filter(p => p.nombre.toLowerCase().includes(texto))
    .forEach(p => {

      cont.innerHTML += `
        <div class="card">
          <img src="${p.img}">
          <h3>${p.nombre}</h3>
          <p>$${p.precio}</p>
          <button onclick="agregarCarrito(${p.id})">Agregar</button>
        </div>
      `;
    });
}
function filtrarPorPrecio(){

  let min = parseFloat(document.getElementById("precioMin").value) || 0;
  let max = parseFloat(document.getElementById("precioMax").value) || Infinity;

  let productos = obtenerProductos();
  let cont = document.getElementById("productos");

  cont.innerHTML = "";

  productos
    .filter(p => p.precio >= min && p.precio <= max)
    .forEach(p => {

      cont.innerHTML += `
        <div class="card">
          <img src="${p.img}">
          <h3>${p.nombre}</h3>
          <p>$${p.precio}</p>
          <button onclick="agregarCarrito(${p.id})">Agregar</button>
        </div>
      `;
    });
}
// ❌ ELIMINAR DEL CARRITO
function eliminarProducto(index){
  carrito.splice(index, 1);
  mostrarCarrito();
}
function enviarWhatsApp(){

  if(carrito.length === 0){
    alert("No hay productos");
    return;
  }

  let msg = "Hola, quiero cotizar:\n\n";
  let total = 0;

  carrito.forEach(p => {
    msg += `- ${p.nombre} $${p.precio}\n`;
    total += p.precio;
  });

  msg += `\nTotal: $${total}`;

  // 👇 AQUÍ PONES EL NÚMERO DE LA EMPRESA
  let numero = "5214771731889"; 

  let url = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;

  window.open(url, "_blank");
}
// 🧑‍💼 ADMIN
function mostrarAdmin(){
  let productos = obtenerProductos();
  let cont = document.getElementById("listaAdmin");

  if(!cont) return;

  cont.innerHTML = "";

  productos.forEach((p,i) => {
    cont.innerHTML += `
      <div>
        <img src="${p.img}" width="50">
        ${p.nombre} - $${p.precio} - Stock: ${p.stock}
        <button onclick="eliminarAdmin(${i})">Eliminar</button>
        <button onclick="editarProducto(${i})">Editar</button>
      </div>
    `;
  });
}function agregarProducto(){

  let productos = obtenerProductos();

  let archivo = document.getElementById("imagen").files[0];

  if(!archivo){
    alert("Selecciona una imagen");
    return;
  }

  let reader = new FileReader();

  reader.onload = function(e){

    let nuevo = {
      id: Date.now(),
      nombre: document.getElementById("nombre").value,
      precio: parseFloat(document.getElementById("precio").value),
      stock: document.getElementById("stock").value === "" 
              ? null 
              : parseInt(document.getElementById("stock").value),
      img: e.target.result // 👈 imagen en base64
    };

    productos.push(nuevo);

    localStorage.setItem("productos", JSON.stringify(productos));
    document.getElementById("mensaje").innerText = "Agregado exitosamente ✅"; // 👈 AGREGA ESTA LÍNEA
    mostrarAdmin();
  };

  reader.readAsDataURL(archivo);
}

function eliminarAdmin(i){
  let productos = obtenerProductos();

  productos.splice(i,1);

  localStorage.setItem("productos", JSON.stringify(productos));
  mostrarAdmin();
}
function editarProducto(i){
  let productos = obtenerProductos();
  let p = productos[i];

  let nuevoNombre = prompt("Nombre", p.nombre);
  let nuevoPrecio = prompt("Precio", p.precio);
  let nuevoStock = prompt("Stock (deja vacío para ilimitado)", p.stock ?? "");

  p.nombre = nuevoNombre;
  p.precio = parseFloat(nuevoPrecio);

  // 👇 lógica para null
  if(nuevoStock === "" || nuevoStock === null){
    p.stock = null; // ilimitado
  } else {
    p.stock = parseInt(nuevoStock);
  }

  localStorage.setItem("productos", JSON.stringify(productos));
  mostrarAdmin();
}