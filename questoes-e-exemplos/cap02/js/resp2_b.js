const frm = document.querySelector("form");
const inValor = frm.querySelector("#inValor");
const inTempo = frm.querySelector("#inTempo");
const outResp = document.querySelector("h2");
frm.addEventListener("submit", (e)=>{
    outResp.textContent="";
    const valor = Number(inValor.value);
    const tempo = Number(inTempo.value);
    const conta = Math.floor(tempo * valor /15);
    outResp.textContent=`O total a ser pago é de R$${conta}.`
    e.preventDefault()
})