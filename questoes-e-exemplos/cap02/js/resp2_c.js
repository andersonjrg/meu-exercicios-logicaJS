const frm = document.querySelector("form");
const inProduto = frm.querySelector("#inProduto");
const inPreco = frm.querySelector("#inPreco");
const h2 = document.querySelector("h2");
const outResp1 = document.querySelector("#outResp1");
const outResp2 = document.querySelector("#outResp2");
frm.addEventListener("submit", (e)=>{
    h2.textContent="";
    outResp1.textContent="";
    outResp2.textContent="";
    const produto = inProduto.value;
    const preco = inPreco.value;
    const desconto = preco * 0.5;
    const triplo = (2 * preco) + desconto;
    h2.textContent=`Promoção ${produto}!`;
    outResp1.textContent=`Na compra de 3, pague R$${triplo}`;
    outResp2.textContent=`O terceiro produto custa apenas ${desconto}`;
    e.preventDefault();
})