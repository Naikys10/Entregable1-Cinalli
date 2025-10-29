// -----------------------------
// Simulador de compras - SinBr.Store
// -----------------------------

// ARRAY DE PRODUCTOS
const productos = [
  { nombre: "Remera Oversize", precio: 12000 },
  { nombre: "Buzo Hoodie", precio: 23000 },
  { nombre: "Campera Bomber", precio: 58000 },
];

// FUNCIÓN 1: Mostrar productos
function mostrarProductos(lista) {
  console.log(" Productos disponibles:");
  for (let i = 0; i < lista.length; i++) {
    console.log(`${i + 1}. ${lista[i].nombre} - $${lista[i].precio}`);
  }
}

// FUNCIÓN 2: Calcular total del carrito
function calcularTotal(carrito) {
  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    total += carrito[i].precio;
  }
  return total;
}

// FUNCIÓN 3: Aplicar descuento
function aplicarDescuento(total, porcentaje) {
  const descuento = (total * porcentaje) / 100;
  return total - descuento;
}

// -----------------------------
// PROGRAMA PRINCIPAL
// -----------------------------

alert("Bienvenido/a a SinBrStore - Tienda de Ropa Streetwear");
mostrarProductos(productos);

let carrito = [];
let continuar = true;

while (continuar) {
  let opcion = prompt(
    "Elegí una opción:\n1. Agregar producto\n2. Ver total\n3. Finalizar compra\n4. Salir"
  );

  if (opcion === "1") {
    let indice =
      parseInt(
        prompt("Ingresá el número del producto que querés agregar (1-3):")
      ) - 1;

    if (indice >= 0 && indice < productos.length) {
      carrito.push(productos[indice]);
      alert(`${productos[indice].nombre} agregado al carrito.`);
    } else {
      alert(" Producto inválido. Intentá nuevamente.");
    }
  } else if (opcion === "2") {
    if (carrito.length === 0) {
      alert("🛒 Tu carrito está vacío.");
    } else {
      let total = calcularTotal(carrito);
      console.log("Productos en el carrito:");
      carrito.forEach((p) => console.log(`${p.nombre} - $${p.precio}`));
      alert(` Total hasta ahora: $${total}`);
    }
  } else if (opcion === "3") {
    if (carrito.length === 0) {
      alert(" No tenés productos en el carrito.");
    } else {
      let total = calcularTotal(carrito);
      const tieneDescuento = confirm("¿Tenés un código de descuento?");

      if (tieneDescuento) {
        const codigo = prompt("Ingresá tu código de descuento:");
        if (codigo === "Berres10") {
          total = aplicarDescuento(total, 10);
          alert(" Descuento aplicado: 10% menos.");
        } else {
          alert(" Código inválido. No se aplicó descuento.");
        }
      }

      alert(` Total final a pagar: $${total}`);
      const confirmar = confirm("¿Deseás confirmar tu compra?");
      if (confirmar) {
        alert(" ¡Gracias por tu compra en SinbrStore!");
        console.log("Compra confirmada:", carrito);
        carrito = [];
      } else {
        alert("Compra cancelada.");
      }
    }
  } else if (opcion === "4") {
    continuar = false;
    alert(" Gracias por visitar SinBrStore. ¡Hasta la próxima!");
  } else {
    alert(" Opción inválida. Elegí del 1 al 4.");
  }
}

console.log("Programa finalizado.");
