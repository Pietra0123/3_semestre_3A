import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

router.get('/quiz', async (req, res) => {
    try {

        const comando = `SELECT * FROM quiz`;
        const resultado = await BD.query(comando);
        const todasPerguntas = resultado.rows;

        if (todasPerguntas.length === 0) {
            return res.status(404).json({
                message: 'Nenhuma pergunta cadastrada.'
            });
        }

        const indice = Math.floor(
            Math.random() * todasPerguntas.length
        );

        const perguntaSorteada = todasPerguntas[indice];

        const opcoes = [
            perguntaSorteada.opcao_01,
            perguntaSorteada.opcao_02,
            perguntaSorteada.opcao_03,
            perguntaSorteada.opcao_04
        ];

        return res.status(200).json({
            id: perguntaSorteada.id_quiz,
            tema: perguntaSorteada.tema,
            pergunta: perguntaSorteada.perguntas,
            imagem: perguntaSorteada.quiz_url,
            opcoes: opcoes,
            respostaCorreta: perguntaSorteada.resposta_correta
        });

    } catch (erro) {
        return res.status(500).json({
            erro: "Erro interno ao gerar rodada",
            detalhes: erro.message
        });
    }
});

export default router;