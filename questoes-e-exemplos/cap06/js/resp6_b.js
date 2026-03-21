const frm = document.querySelector("form")
const lista = document.querySelector("h2")
const resp = document.querySelector("pre")
const numeros = []
let tam
frm.addEventListener("submit", (e) => {
    e.preventDefault()
    num = Number(frm.inNum.value)
    if(isNaN(num)){
        resp.textContent=`Insira um número válido.`
        frm.inNum.focus()
        frm.reset()
        return
    } else if (numeros.includes(num)){
        resp.textContent=`Não é permitido adicionar números repetidos.`
        frm.inNum.focus()
        return
    }
    numeros.push(num)
    tam = numeros.length
    lista.textContent= `Números: ${numeros.join(", ")}`
    frm.reset()

})

frm.btVerif.addEventListener("click", (e) => {
    frm.reset()
    let ordem = true
    for (let i=0; i<tam-1; i++){
    if(numeros[i]>numeros[i+1]){
        ordem = false
        break
    }
    }
    lista.textContent= `Números: ${numeros.join(", ")}`
    if(ordem){
    resp.className=`fonte-azul`
    resp.textContent = `Os números inseridos estão em ordem crescente.`
    } else {
    resp.className=`fonte-vermelha`
    resp.textContent = `Os números inseridos não estão em ordem crescente...`
    }
})