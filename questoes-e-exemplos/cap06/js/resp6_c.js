let acertos;
do {
    const entrada = prompt("Número de acertos para a aprovação:");
    if (entrada === null) {
        alert("Operação cancelada. Por favor, insira um número.");
        continue;
    } else if (entrada.trim() === "") {
        alert("Insira um número válido (maior ou igual a 0).");
        continue;
    }
    acertos = Number(entrada);
    if(isNaN(acertos) || acertos < 0) {
        alert("Insira um número válido de acertos.")
    }
} while (isNaN(acertos) || acertos === undefined || acertos < 0);
alert(`O número de acertos definido foi: ${acertos}`);


const candidatos = []
const frm = document.querySelector("form")
const resp = document.querySelector("pre")
const inNome = frm.inNome
inNome.focus()

frm.addEventListener("submit", (e) =>{
    e.preventDefault()
    resp.textContent=``
    const nome = inNome.value
    const inNota = frm.inNum
    const nota = Number(inNota.value)
    if(nome.trim() === ""){
        alert("Insira um nome.")
        inNome.focus()
        return
    } else if(inNota.value.trim() === "" || isNaN(nota) || nota < 0){
        alert("Insira uma pontuação válida")
        inNome.focus()
        return
    } else {
    candidatos.push({nome, nota})
    resp.textContent=`Candidato adicionado`
    frm.reset()
    inNome.focus()
    return}
})


frm.btListar.addEventListener("click", () => {
    resp.textContent=``
    if(candidatos.length < 1) {
        alert("Para exibir a lista, deve-se adicionar ao mínimo um candidato.")
        inNome.focus()
        return
    } else {
        const lista = candidatos.map(({nome, nota}) => `${nome}: ${nota} acertos.`).join("\n")
        resp.textContent = lista
        }
    })


frm.btAprovados.addEventListener("click", () => {
    resp.textContent=``
    const aprovados = candidatos.filter(({nota}) => nota >= acertos)
    if(aprovados.length === 0){
        resp.textContent=`Nenhum candidato aprovado.`
        return
    } else {
    const candidatosOrdem = [... aprovados]
    candidatosOrdem.sort((a,b) => b.nota - a.nota)
    let lista = ``
    candidatosOrdem.forEach(({nome, nota}, i) => {
        lista += `${i+1}°. ${nome}: ${nota} acertos.\n`
    })
    resp.textContent = lista
    }
})