// Algorithm 09

function converterTemperatura(valor, tipoConversao = "CtoF") {

  let resultado;

  if (tipoConversao === "CtoF") {

    resultado = (valor * 9/5) + 32;

    return {
      tipo: "Celsius para Fahrenheit",
      celsius: Number(valor.toFixed(2)),
      fahrenheit: Number(resultado.toFixed(2))
    };

  }

  if (tipoConversao === "FtoC") {

    resultado = (valor - 32) * 5/9;

    return {
      tipo: "Fahrenheit para Celsius",
      fahrenheit: Number(valor.toFixed(2)),
      celsius: Number(resultado.toFixed(2))
    };

  }

}

// exemplo de uso
const exemplo = converterTemperatura(25, "CtoF");

console.log("Tipo:", exemplo.tipo);
console.log("Celsius:", exemplo.celsius);
console.log("Fahrenheit:", exemplo.fahrenheit);

module.exports = converterTemperatura;