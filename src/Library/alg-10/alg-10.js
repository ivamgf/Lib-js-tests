// Algorithm 10

function calcularVelocidadeMedia(distanciaKm, tempo, unidadeTempo = "h") {

  let tempoHoras;

  if (unidadeTempo === "min") {
    tempoHoras = tempo / 60;
  } else {
    tempoHoras = tempo;
  }

  const velocidade = distanciaKm / tempoHoras;

  return {
    distanciaKm: Number(distanciaKm.toFixed(2)),
    tempoHoras: Number(tempoHoras.toFixed(2)),
    velocidadeMedia: Number(velocidade.toFixed(2))
  };

}

// exemplo de uso
const resultado = calcularVelocidadeMedia(120, 2);

console.log("Distância:", resultado.distanciaKm);
console.log("Tempo (horas):", resultado.tempoHoras);
console.log("Velocidade média:", resultado.velocidadeMedia, "km/h");

module.exports = calcularVelocidadeMedia;