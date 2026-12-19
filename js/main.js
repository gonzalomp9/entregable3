alert("Bienvenido al simulador de máquina de infusiones.")

const cantidadMinimaDescuento = 3

// FUNCIONES

// pide numero
const pedirNumeroDeInfusion = mensaje => parseInt(prompt(mensaje), 10)

// calcula el total y si va descuento
const calcularTotal = (precioPorInfusion, cantidadDeInfusiones) => {
  let total = precioPorInfusion * cantidadDeInfusiones
  if (cantidadDeInfusiones >= cantidadMinimaDescuento) {
    total = total - total * 0.10
  }
  return total
}

// solo muestra el detalle por consola
function mostrarDetalleDeCompra(nombre, cantidad, total) {
  console.log("Producto: " + nombre)
  console.log("Cantidad: " + cantidad)

  if (cantidad >= cantidadMinimaDescuento) {
    console.log("Descuento aplicado: 10%")
  } else {
    console.log("Descuento aplicado: no corresponde)")
  }

  console.log("Total pagado: $" + total)
}

// avisa que se prepara y entrega el producto
const entregarProducto = function (nombre) {
  alert("Estamos preparando tu " + nombre + "...")
  alert("Producto entregado. ¡Disfrutá tu " + nombre + "!")
}

// menu

let infusion = ""
let precioDeInfusion = 0

// usamos el while para que vuelva a preguntar hasta que este ok
while (infusion === "") {
  const opcion = prompt(
    "¿Qué te gustaría tomar?\n" +
    "1 - Café - $ 6500\n" +
    "2 - Chocolatada - $ 6000\n" +
    "3 - Té - $ 4500\n" +
    "4 - Mate cocido - $ 3000"
  )

  switch (opcion) {
    case "1":
      infusion = "Café"
      precioDeInfusion = 6500
      break
    case "2":
      infusion = "Chocolatada"
      precioDeInfusion = 6000
      break
    case "3":
      infusion = "Té"
      precioDeInfusion = 4500
      break
    case "4":
      infusion = "Mate cocido"
      precioDeInfusion = 3000
      break
    default:
      alert("Opción inválida. Elegí entre 1 y 4.")
      break
  }
}

// preguntamos cantidad

let cantidad = pedirNumeroDeInfusion("¿Cuántas unidades de " + infusion + " querés?")

// validamos que sea un numero mayor a 0
while (isNaN(cantidad) || cantidad <= 0) {
  cantidad = pedirNumeroDeInfusion("Cantidad inválida. Probá de nuevo:")
}

// guardamos lo que devuelve para usarlo
const total = calcularTotal(precioDeInfusion, cantidad)

mostrarDetalleDeCompra(infusion, cantidad, total)

alert("Total a pagar: $" + total + "\nPago realizado correctamente.")

entregarProducto(infusion)
