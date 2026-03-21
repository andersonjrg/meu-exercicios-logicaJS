const prompt = require("prompt-sync")();
const peso = Number(prompt("Peso da ração(kg)"));
const consumo = Number(prompt("Consumo diário(gramas/dia)"));
const tempo = Math.floor(peso * 1000 / consumo);
const resto = (peso * 1000) % consumo;
console.log(`
Essa quantidade é suficiente para ${tempo} dias,
sobrando ${resto} gramas.`)