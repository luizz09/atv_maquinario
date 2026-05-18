let resposta = document.getElementById(`resposta`)
let btn_cadastrar = document.getElementById(`btn_cadastrar`)

btn_cadastrar.addEventListener('click', (e)=>{
    e.preventDefault()
    let nome = document.getElementById(`nome`).value
    let marca = document.getElementById(`marca`).value
    let porte = document.getElementById(`porte`).value
    let ano = Number(document.getElementById(`ano`).value)
    let precoCusto = Number(document.getElementById(`precoCusto`).value)

    const valores = {
        nome: nome,
        marca: marca,
        porte: porte,
        ano: ano,
        precoCusto: precoCusto
    }

    fetch('http://localhost:3000/maquinario',{
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(valores)
    })
    .then(res => res.json())
    .then(dados =>{
        resposta.innerHTML = ''
        resposta.innerHTML += dados.message
    })
    .catch((err)=>{
        console.error('Erro ao cadastrar os dados!',err)
    })
})