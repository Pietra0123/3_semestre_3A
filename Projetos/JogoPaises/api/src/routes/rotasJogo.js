import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

//Endpoint para sortear Questão
router.get('/jogo', async (req, res) =>{
    try{
     
     const comando = `SELECT * FROM questoes`;
     const resultado = await BD.query(comando);
     const todasQuestoes = resultado.rows;

//Validar a condição se existe questoes cadastradas
 if(todasQuestoes.length === 0){
    return res.status(404).json({message: 'Nenhuma questão cadastrada no banco.'})
 }
   const indice = Math.floor(Math.random() * todasQuestoes.length);
   const perguntaSorteada = todasQuestoes[indice];
   
//Monta as opções recolhendo as colunas na linha 
   const opcoes = [
    perguntaSorteada.opcao1,
    perguntaSorteada.opcao2,
    perguntaSorteada.opcao3,
    perguntaSorteada.opcao4,
   ];
   return res.status(200).json({
       imagem: perguntaSorteada.foto,
       respostaCorreta: perguntaSorteada.resposta_correto,
       opcoes: opcoes
   })

    }catch(erro){
     return res.status(500).json({erro: "Erro interno ao gerar rodada" + erro})
    }
})

export default router



