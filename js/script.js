const productos = [
  {
    id: 1,
    nombre: "Lápiz Nº2",
    categoria: "Escritura",
    descripcion: "Lápiz de grafito HB ideal para escritura y dibujo.",
    precio: 0.50,
    stock: 200,
    icono: "fa-pencil-alt"
  },
  {
    id: 2,
    nombre: "Bolígrafo Azul",
    categoria: "Escritura",
    descripcion: "Bolígrafo de tinta azul con punta fina.",
    precio: 1.20,
    stock: 150,
    icono: "fa-pen"
  },
  {
    id: 3,
    nombre: "Cuaderno A5",
    categoria: "Papelería",
    descripcion: "Cuaderno tamaño A5 con 100 hojas rayadas.",
    precio: 3.50,
    stock: 100,
    icono: "fa-book"
  },
  {
    id: 4,
    nombre: "Marcador Permanente",
    categoria: "Marcadores",
    descripcion: "Marcador permanente punta gruesa color negro.",
    precio: 2.00,
    stock: 80,
    icono: "fa-highlighter"
  },
  {
    id: 5,
    nombre: "Resaltador Amarillo",
    categoria: "Marcadores",
    descripcion: "Resaltador fluorescente amarillo de larga duración.",
    precio: 1.80,
    stock: 120,
    icono: "fa-marker"
  },
  {
    id: 6,
    nombre: "Grapadora Mediana",
    categoria: "Oficina",
    descripcion: "Grapadora metálica estándar para oficina.",
    precio: 6.90,
    stock: 40,
    icono: "fa-stapler"
  },
  {
    id: 7,
    nombre: "Caja de Clips",
    categoria: "Oficina",
    descripcion: "Caja con 100 clips metálicos tamaño estándar.",
    precio: 1.00,
    stock: 300,
    icono: "fa-paperclip"
  },
  {
    id: 8,
    nombre: "Carpeta de Plástico",
    categoria: "Organización",
    descripcion: "Carpeta de plástico con broche para almacenar documentos.",
    precio: 2.50,
    stock: 90,
    icono: "fa-folder"
  },
  {
    id: 9,
    nombre: "Post-it Amarillo",
    categoria: "Notas Adhesivas",
    descripcion: "Block de notas adhesivas color amarillo (100 hojas).",
    precio: 2.20,
    stock: 110,
    icono: "fa-sticky-note"
  },
  {
    id: 10,
    nombre: "Tijeras de Oficina",
    categoria: "Oficina",
    descripcion: "Tijeras metálicas de 20 cm para uso general.",
    precio: 3.80,
    stock: 60,
    icono: "fa-cut"
  }
];


function imprimirProductosEnHTML(productos) {
  const contenedorProductos = document.getElementById("products-container");

  productos.forEach((producto) => {
    let cardProducto = document.createElement("article");
    cardProducto.classList = "product-item";

    cardProducto.innerHTML = `
        <h2>Producto: ${producto.nombre}</h2>
        <p>Categoría: ${producto.categoria}</p>
        <p>Precio: $${producto.precio}</p>
        
        <p>Descripción: ${producto.descripcion}</p>
        <p>Imagen: <i class="fa-solid ${producto.icono}"></i></p>
        <button id="btnComprar${producto.id}">Comprar</button>
       
    `;

    contenedorProductos.appendChild(cardProducto);
    const botonComprar = document.getElementById(`btnComprar${producto.id}`);

    // Agrego producto al carrito
    botonComprar.addEventListener("click", () => {
      alert(`Has comprado: ${producto.nombre} por $${producto.precio}`);

      carrito.push({ producto: producto.nombre, precio: producto.precio });

      localStorage.setItem("carrito", JSON.stringify(carrito));

      imprimirCarrito(carrito);
    });
  });
}

function imprimirCarrito(carrito) {
  const contenedorCarrito = document.getElementById("cart-container");
  contenedorCarrito.innerHTML = "<h2>Carrito de Compras</h2>";
  let total = 0;
  carrito.forEach((item, index) => {
    total = total + parseFloat(item.precio)
    contenedorCarrito.innerHTML += `
            <p>${index + 1}. ${item.producto} - $${item.precio}</p>            
        `;
  });

  contenedorCarrito.innerHTML += `<h3>Total: $${total}</h3>`;
}

// Ejecución del programa
imprimirProductosEnHTML(productos);

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

if (carrito.length > 0) {
  imprimirCarrito(carrito);
}

