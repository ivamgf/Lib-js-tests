// Algorithm 07

function calcularConsumo(distanciaKm, combustivelLitros, combustivelDisponivel = null) {

  const consumoMedio = distanciaKm / combustivelLitros;

  let autonomia = null;

  if (combustivelDisponivel !== null) {
    autonomia = consumoMedio * combustivelDisponivel;
  }

  return {
    distanciaKm: Number(distanciaKm.toFixed(2)),
    combustivelLitros: Number(combustivelLitros.toFixed(2)),
    consumoMedio: Number(consumoMedio.toFixed(2)),
    autonomiaEstimada: autonomia !== null ? Number(autonomia.toFixed(2)) : null
  };

}

// exemplo de uso
const resultado = calcularConsumo(300, 25, 10);

console.log("Distância percorrida:", resultado.distanciaKm);
console.log("Combustível gasto:", resultado.combustivelLitros);
console.log("Consumo médio:", resultado.consumoMedio, "km/L");
console.log("Autonomia estimada:", resultado.autonomiaEstimada, "km");

module.exports = calcularConsumo;