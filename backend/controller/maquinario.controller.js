const Maquinario = require('../models/Maquinario')

const cadastrar = async(req, res)=>{
    const valores = req.body
    console.log(valores)

    if(valores.porte === 'pequeno'){
        precoFinal = valores.precoCusto * 1.18
    }else if(valores.porte === 'medio'){
        precoFinal = valores.precoCusto * 1.24
    }else if(valores.porte === 'grande'){
        precoFinal = valores.precoCusto * 1.32
    }

    const valores2 = {
        nome: valores.nome,
        marca: valores.marca,
        porte: valores.porte,
        ano: valores.ano,
        precoCusto: valores.precoCusto,
        precoFinal: precoFinal
    }

    try{
        await Maquinario.create(valores2)
        res.status(200).json({message: 'Dados do maquinário cadastrados com sucesso!'})
    }catch(err){
        res.status(500).json({message: 'Erro ao cadastrar maquinário'})
        console.error('Erro ao cadastrar maquinário', err)
    }
}

module.exports = {cadastrar}