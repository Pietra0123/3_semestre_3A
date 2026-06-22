import { Router } from "express";
import {BD} from "../../db.js";
import jwt from 'jsonwebtoken'
import { autenticarToken } from "../middlewares/autenticacao.js";

const router = Router();
const SECRET_KEY = "sua_chave_secreta";

// Listar todos os serviços
router.get('/', autenticarToken, async (req, res) => {
    try {
        const comando = `SELECT * FROM servicos`;
        const servicos = await BD.query(comando);
        return res.status(200).json(servicos.rows);
    } catch (error) {
        console.error('Erro ao listar serviços', error.message);
        return res.status(500).json({ error: 'Erro ao listar serviços' });
    }
});

// Cadastrar novo serviço
router.post('/', autenticarToken, async (req, res) => {
    const { nome, preco, descricao } = req.body;
    try {
        const comando = `INSERT INTO servicos (nome, preco, descricao) VALUES ($1, $2, $3)`;
        const valores = [nome, preco, descricao];
        await BD.query(comando, valores);
        return res.status(201).json({ message: 'Serviço cadastrado com sucesso.' });
    } catch (error) {
        console.error('Erro ao cadastrar serviço', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar serviço' });
    }
});

// Atualizar serviço completamente (PUT)
router.put('/:id_servico', autenticarToken, async (req, res) => {
    const { id_servico } = req.params;
    const { nome, preco, descricao } = req.body;
    try {
        const verificar = await BD.query(
            `SELECT * FROM servicos WHERE id_servico = $1`,
            [id_servico]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({ message: 'Serviço não encontrado' });
        }

        const comando = `UPDATE servicos SET nome = $1, preco = $2, descricao = $3 WHERE id_servico = $4`;
        const valores = [nome, preco, descricao, id_servico];
        await BD.query(comando, valores);

        return res.status(200).json({ message: 'Serviço atualizado com sucesso!' });
    } catch (error) {
        console.error('Erro ao atualizar serviço', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar serviço' });
    }
});

// Atualizar serviço parcialmente (PATCH)
router.patch('/:id_servico', autenticarToken, async (req, res) => {
    const { id_servico } = req.params;
    const { nome, preco, descricao } = req.body;

    try {
        const verificar = await BD.query(
            `SELECT * FROM servicos WHERE id_servico = $1`,
            [id_servico]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({ message: 'Serviço não encontrado' });
        }

        const campos = [];
        const valores = [];
        let contador = 1;

        if (nome !== undefined) {
            campos.push(`nome = $${contador}`);
            valores.push(nome);
            contador++;
        }
        if (preco !== undefined) {
            campos.push(`preco = $${contador}`);
            valores.push(preco);
            contador++;
        }
        if (descricao !== undefined) {
            campos.push(`descricao = $${contador}`);
            valores.push(descricao);
            contador++;
        }

        if (campos.length === 0) {
            return res.status(400).json({ message: 'Nenhum campo a atualizar' });
        }

        valores.push(id_servico);
        const comando = `UPDATE servicos SET ${campos.join(', ')} WHERE id_servico = $${contador}`;
        await BD.query(comando, valores);

        return res.status(200).json({ message: 'Serviço atualizado com sucesso!' });
    } catch (error) {
        console.error('Erro ao atualizar serviço', error.message);
        return res.status(500).json({ message: 'Erro interno do servidor: ' + error.message });
    }
});

// Remover serviço
router.delete('/:id_servico', autenticarToken, async (req, res) => {
    const { id_servico } = req.params;
    try {
        const comando = `DELETE FROM servicos WHERE id_servico = $1`;
        await BD.query(comando, [id_servico]);
        return res.status(200).json({ message: 'Serviço removido com sucesso' });
    } catch (error) {
        console.error('Erro ao remover serviço', error.message);
        return res.status(500).json({ message: 'Erro interno do servidor: ' + error.message });
    }
});

export default router;
