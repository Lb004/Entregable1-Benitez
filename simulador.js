// declaración de constantes y arrays
const destinos = ["Madrid", "Buenos Aires", "Tokio", "Nueva York"];
const preciosHospedaje = {
  economico: 30,
  medio: 60,
  lujo: 120,
};

// entrada de datos
function obtenerDatosViaje() {
  const destino = prompt(
    "¿A qué destino deseas viajar?\nOpciones: " + destinos.join(", ")
  );
  const dias = parseInt(prompt("¿Cuántos días planeas quedarte?"));
  const presupuesto = parseFloat(
    prompt("¿Cuál es tu presupuesto total disponible?")
  );

  let tipoHospedaje = prompt(
    "¿Qué tipo de hospedaje prefieres?\nOpciones: económico, medio, lujo"
  ).toLowerCase();
  while (!preciosHospedaje[tipoHospedaje]) {
    tipoHospedaje = prompt(
      "Opción inválida. Ingresa: económico, medio o lujo"
    ).toLowerCase();
  }

  return { destino, dias, presupuesto, tipoHospedaje };
}

// procesamiento
function calcularCostoTotal(dias, tipoHospedaje) {
  const hospedajeTotal = dias * preciosHospedaje[tipoHospedaje];
  const viaticos = dias * 20; // estimación diaria de comidas y transporte
  return hospedajeTotal + viaticos;
}

// mostrar resultados
function mostrarResultado(datos, costoTotal) {
  console.clear();
  console.log("Resumen del viaje:");
  console.log("--------------------");
  console.log("Destino:", datos.destino);
  console.log("Días de estadía:", datos.dias);
  console.log("Hospedaje:", datos.tipoHospedaje);
  console.log("Presupuesto disponible: $" + datos.presupuesto);
  console.log("Costo estimado del viaje: $" + costoTotal);

  if (datos.presupuesto >= costoTotal) {
    alert(
      "¡Buen viaje! Tu presupuesto es suficiente.\nCosto total: $" + costoTotal
    );
  } else {
    alert(
      "Tu presupuesto no es suficiente. Te faltan $" +
        (costoTotal - datos.presupuesto).toFixed(2)
    );
  }
}

// Función principal
function iniciarSimulador() {
  const datos = obtenerDatosViaje();
  const costo = calcularCostoTotal(datos.dias, datos.tipoHospedaje);
  mostrarResultado(datos, costo);
}

// Confirmación para iniciar
if (confirm("¿Quieres iniciar el simulador de viaje?")) {
  iniciarSimulador();
} else {
  alert("¡Hasta la próxima!");
}
