alert("Bienvenido al simulador de máquina de infusiones.")

const CantidadMinimaDescuento = 3
const SegundosDePreparado = 10

// pedimos numero de infu
const pedirNumeroDeInfusion = mensaje => parseInt(prompt(mensaje))

// creamos menu + switch

let infusion = ""
let precioDeInfusion = 0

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
      infusion = "Té";
      precioDeInfusion = 4500
      break;
    case "4":
      infusion = "Mate cocido"
      precioDeInfusion = 3000
      break
    default:
      alert("Opción inválida. Elegí entre 1 y 4.")
      break;
  }
}

let cantidad = pedirNumeroDeInfusion("¿Cuantas unidades querés?")

while(isNaN(cantidad) || cantidad <= 0) {
  cantidad = pedirNumeroDeInfusion("Cantidad invlida. Probá de nuevo:")
}