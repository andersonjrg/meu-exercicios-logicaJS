const frm = document.querySelector("form");
const resp1 = document.querySelector("h2");
const resp2 = document.querySelector("h3");
frm.addEventListener("submit", (e) => {
    e.preventDefault();
    resp1.textContent=``;
    resp2.textContent=``;
    const valor = Number(frm.inValor.value);
    if(isNaN(valor)||valor < 1){
        resp1.textContent=`Valor inválido. Insira um valor positivo`;
        resp2.textContent=`O depósito mínimo é de R$1,00`;
        frm.inValor.focus();
        return;
    }
    let preco
    if(valor < 1.75){
        preco = 1;
    } else if (valor < 3){
        preco = 1.75;
    } else {
        preco = 3;
    }
    let tempo
    switch (preco) {
        case 1:
            tempo = 30;
            break;
        case 1.75:
            tempo = 60;
            break;
        case 3.00:
            tempo = 120;
            break;
    }
    let tempoTotal = Math.floor(valor/preco)*(tempo);
    let horas = Math.floor(tempoTotal/60);
    let minutos = tempoTotal % 60;
    resp1.textContent=`Tempo:${horas}h${minutos}min`;
    if (valor % preco !== 0){
    let troco = (valor % preco).toFixed(2);
    resp2.textContent=`Troco: R$${troco}`
    }
        
})