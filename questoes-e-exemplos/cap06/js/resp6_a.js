const frm = document.querySelector("form")
const resp = document.querySelector("pre")
const clubes = []
frm.addEventListener("submit", (e) => {
    e.preventDefault()
    resp.innerText = ""
    const clube = frm.inClube.value
    clubes.push(clube)
    frm.reset()
    frm.inClube.focus()
    for(let i = 0; i<clubes.length; i++){
        resp.innerText += `${i+1}. ${clubes[i]}\n`
    }
})
frm.btListar.addEventListener("click", (e) => {
    if(clubes.length > 0){
        resp.innerText=``
        for(let i=0; i<clubes.length; i++){
            resp.innerText += `${i+1}. ${clubes[i]}\n`
        }
    }
    else{
        resp.innerText=`No momento, nenhum clube foi adicionado.`
        frm.inClube.focus()
        return
    }
})
frm.btTabela.addEventListener("click", (e) => {
    if((clubes.length % 2) == 0){
        resp.innerText = ""
        for(let i = 0; i<clubes.length/2; i++) {
            resp.innerText += `${i+1}° jogo: ${clubes[i]} x ${clubes[(clubes.length)-(i+1)]}\n`
        }
    } else {
        resp.innerText += `Não é possível montar a tabela com uma quantidade ímpar de clubes`
    }
})