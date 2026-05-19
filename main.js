// --- ESTADO LÓGICO DEL SISTEMA (Base de datos simulada en memoria) ---
// Aquí están cargados tus productos de prueba estratégicos para la defensa
let baseDeDatosPerfumes = [
  { 
    id: 1, 
    nombre: "Wesley Intense", 
    categoria: "Amaderado", 
    ml: 100, 
    precio: 850.00, 
    stock: 15 // Producto estrella con stock estable
  },
  { 
    id: 2, 
    nombre: "Wesley Aqua Premium", 
    categoria: "Cítrico", 
    ml: 120, 
    precio: 620.00, 
    stock: 2 // Producto con stock bajo para mostrar la alerta amarilla
  },
  { 
    id: 3, 
    nombre: "Wesley Rose Gold", 
    categoria: "Floral", 
    ml: 75, 
    precio: 740.00, 
    stock: 0 // Producto agotado para demostrar restricciones de compra
  }
];

let carrito = [];

// --- FUNCIÓN DE NAVEGACIÓN ORIGINAL ---
function abrir_cerrar_menu() {
  const menu = document.getElementById('menu');
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

// --- RENDERIZAR EL CATÁLOGO DE PRODUCTOS ---
function renderizarCatalogo() {
  const contenedor = document.getElementById('contenedor-productos');
  contenedor.innerHTML = "";

  baseDeDatosPerfumes.forEach(perfume => {
    const estaDisponible = perfume.stock > 0;
    
    const productoHTML = `
      <div class="producto">
        <div class="placeholder-img">WESLEY PERFUMES</div>
        <h3>${perfume.nombre}</h3>
        <span class="categoria-tag">${perfume.categoria}</span>
        <p style="margin: 5px 0; color: #777; font-size: 0.9rem;">Presentación: ${perfume.ml} ml</p>
        <p class="precio"><strong>Q${perfume.precio.toFixed(2)}</strong></p>
        <p style="font-size: 0.85rem; color: #666;">Disponibles: ${perfume.stock} uds</p>
        <button 
          onclick="agregarAlCarrito(${perfume.id})" 
          class="boton-comprar" 
          ${!estaDisponible ? 'disabled style="background-color:#ccc; cursor:not-allowed;"' : ''}>
          ${estaDisponible ? 'Añadir al Carrito' : 'Agotado'}
        </button>
      </div>
    `;
    contenedor.innerHTML += productoHTML;
  });
}

// --- RENDERIZAR LA TABLA DE GESTIÓN DE INVENTARIO ---
function renderizarInventario() {
  const tablaBody = document.getElementById('tabla-inventario');
  tablaBody.innerHTML = "";

  baseDeDatosPerfumes.forEach(perfume => {
    let estadoStock = '<span class="badge ok">Stock Estable</span>';
    if (perfume.stock === 0) {
      estadoStock = '<span class="badge vacio">Agotado</span>';
    } else if (perfume.stock <= 4) {
      estadoStock = '<span class="badge bajo">Stock Bajo</span>';
    }

    const filaHTML = `
      <tr>
        <td>#00${perfume.id}</td>
        <td><strong>${perfume.nombre} (${perfume.ml}ml)</strong></td>
        <td>${perfume.categoria}</td>
        <td>Q${perfume.precio.toFixed(2)}</td>
        <td><strong>${perfume.stock} unidades</strong></td>
        <td>${estadoStock}</td>
      </tr>
    `;
    tablaBody.innerHTML += filaHTML;
  });
}

// --- GESTIÓN DE CONTROL DEL CARRITO DE COMPRAS ---
function agregarAlCarrito(id) {
  const perfume = baseDeDatosPerfumes.find(p => p.id === id);
  
  // Buscar si el producto ya está en el carrito temporal
  const itemEnCarrito = carrito.find(item => item.id === id);
  
  // Validar si hay existencias reales en inventario antes de añadir
  const cantidadEnCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;
  
  if (perfume.stock > cantidadEnCarrito) {
    if (itemEnCarrito) {
      itemEnCarrito.cantidad++;
    } else {
      carrito.push({ id: perfume.id, nombre: perfume.nombre, precio: perfume.precio, cantidad: 1 });
    }
    actualizarVistaCarrito();
  } else {
    alert("Lo sentimos, no hay suficiente stock en bodega para demandar más unidades.");
  }
}

function actualizarVistaCarrito() {
  const contenedor = document.getElementById('contenido-carrito');
  const totalPago = document.getElementById('total-pago');
  
  if (carrito.length === 0) {
    contenedor.innerHTML = '<p class="carrito-vacio">El carrito está vacío.</p>';
    totalPago.innerText = "0.00";
    return;
  }

  contenedor.innerHTML = "";
  let sumaTotal = 0;

  carrito.forEach(item => {
    const subtotal = item.precio * item.cantidad;
    sumaTotal += subtotal;

    contenedor.innerHTML += `
      <div class="item-carrito">
        <span>${item.nombre} (x${item.cantidad})</span>
        <span>Q${subtotal.toFixed(2)}</span>
      </div>
    `;
  });

  totalPago.innerText = sumaTotal.toFixed(2);
}

// --- PROCESAR / FINALIZAR COMPRA (Descuento de Inventario Efectivo) ---
function simularCompra() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío. Añade fragancias primero.");
    return;
  }

  // Descontar del inventario maestro
  carrito.forEach(itemCarrito => {
    const perfumeMaestro = baseDeDatosPerfumes.find(p => p.id === itemCarrito.id);
    if (perfumeMaestro) {
      perfumeMaestro.stock -= itemCarrito.cantidad;
    }
  });

  alert("¡Compra procesada con éxito! El inventario de Bodegas Wesley ha sido actualizado.");
  
  // Limpiar carrito y refrescar interfaces visuales
  carrito = [];
  actualizarVistaCarrito();
  renderizarCatalogo();
  renderizarInventario();
}

// --- FORMULARIO DE REGISTRO (MÓDULO DE ENTRADA DE DATOS) ---
document.getElementById('formulario-producto').addEventListener('submit', function(e) {
  e.preventDefault(); // Evita que la página se recargue perdiendo los datos guardados

  const nombre = document.getElementById('nombre').value;
  const categoria = document.getElementById('categoria').value;
  const precio = parseFloat(document.getElementById('precio').value);
  const stock = parseInt(document.getElementById('stock').value);

  // Crear el nuevo objeto estructurado (asigna 100ml por defecto para mantener el estándar visual)
  const nuevoPerfume = {
    id: baseDeDatosPerfumes.length + 1,
    nombre: nombre,
    categoria: categoria,
    ml: 100, 
    precio: precio,
    stock: stock
  };

  // Guardar en el arreglo global
  baseDeDatosPerfumes.push(nuevoPerfume);

  // Limpiar los campos del formulario
  this.reset();

  // Refrescar ambas pantallas instantáneamente
  renderizarCatalogo();
  renderizarInventario();
  
  alert(`La fragancia "${nombre}" ha sido registrada e integrada al inventario con éxito.`);
});

// --- CARGA INICIAL DE LA APLICACIÓN ---
window.onload = function() {
  renderizarCatalogo();
  renderizarInventario();
};