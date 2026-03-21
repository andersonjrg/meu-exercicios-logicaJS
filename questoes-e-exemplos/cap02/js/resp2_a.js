const frm = document.querySelector("form")
const inMed = frm.querySelector("#inMed");
const inPreco = frm.querySelector("#inPreco");
const outResp1 = document.querySelector("#outResp1");
const outResp2 = document.querySelector("#outResp2");
frm.addEventListener("submit", (e)=>{
    outResp1.textContent = "";
    outResp2.textContent = "";
    const med = inMed.value;
    const preco = Number(inPreco.value);
    const outPromo = Math.floor(preco * 2);
    outResp1.textContent = `Promoção ${med}!`;
    outResp2.textContent = `Na compra de 2 unidades, pague ${outPromo}!`;
    
    e.preventDefault();
})
