// Algorithm 08

function calcularAreaTerreno(largura, comprimento, valorMetroQuadrado = null) {

  const area = largura * comprimento;

  let valorTerreno = null;

  if (valorMetroQuadrado !== null) {
    valorTerreno = area * valorMetroQuadrado;
  }

  return {
    largura: Number(largura.toFixed(2)),
    comprimento: Number(comprimento.toFixed(2)),
    area: Number(area.toFixed(2)),
    valorMetroQuadrado: valorMetroQuadrado !== null ? Number(valorMetroQuadrado.toFixed(2)) : null,
    valorTerreno: valorTerreno !== null ? Number(valorTerreno.toFixed(2)) : null
  };
}

// exemplo de uso
const resultado = calcularAreaTerreno(10, 20, 500);

console.log("Largura:", resultado.largura);
console.log("Comprimento:", resultado.comprimento);
console.log("Área:", resultado.area, "m²");
console.log("Valor estimado do terreno:", resultado.valorTerreno);

module.exports = calcularAreaTerreno;