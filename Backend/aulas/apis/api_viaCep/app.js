import express from 'express';

const app = express();

app.get('/', async(req, res) => {
    res.status(200).json("Api funcionando");
})
//Criando um novo endpoint para consumir dados da Api ViaCep
app.get('/cep/:codigo', async(req, res) =>{
    const codigo = req.params.codigo;
    //o metodo fetch é o mensageiro que vai até a outra api
    //e trás a resposta
    const resposta = await fetch(`https://viacep.com.br/ws/${codigo}/json/`)
    const dados = await resposta.json();

    res.status(201).json(dados);
})

const porta = 3000;
app.listen(porta, () =>{
    console.log(`https://localhost:${porta}`)
})