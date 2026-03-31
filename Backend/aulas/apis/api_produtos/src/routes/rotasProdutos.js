import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();


router.get('/produtos', async (req, res) => {
    try {
        const comando = `SELECT * FROM produtos`;
        const produtos = await BD.query(comando);
        return res.status(200).json(produtos.rows);
    } catch (error) {
        console.error('Erro ao listar produtos', error.message);
        return res.status(500).json({ error: 'Erro ao listar produtos' });
    }
});


router.post('/produtos', async (req, res) => {
    const { nome, preco, url_imagem, link_produto, categoria, frete_gratis, descricao } = req.body;

    try {
        const comando = `
            INSERT INTO produtos(nome, preco, url_imagem, link_produto, categoria, frete_gratis, descricao)
            VALUES($1, $2, $3, $4, $5, $6, $7)
        `;

        const valores = [nome, preco, url_imagem, link_produto, categoria, frete_gratis, descricao];

        await BD.query(comando, valores);

        return res.status(201).json('Produto cadastrado com sucesso!');
    } catch (error) {
        console.error('Erro ao cadastrar produto', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar produto' });
    }
});

router.put('/produtos/:id_produtos', async (req, res) => {
    const { id_produtos } = req.params;
    const { nome, preco, url_imagem, link_produto, categoria, frete_gratis, descricao } = req.body;

    try {
        const verificar = await BD.query(
            'SELECT * FROM produtos WHERE id_produtos = $1',
            [id_produtos]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({ message: 'Produto não encontrado' });
        }

        const comando = `
            UPDATE produtos 
            SET nome = $1, preco = $2, url_imagem = $3, link_produto = $4,
                categoria = $5, frete_gratis = $6, descricao = $7
            WHERE id_produtos = $8
        `;

        const valores = [nome, preco, url_imagem, link_produto, categoria, frete_gratis, descricao, id_produtos];

        await BD.query(comando, valores);

        return res.status(200).json('Produto atualizado com sucesso');
    } catch (error) {
        console.error('Erro ao atualizar produto', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar produto' + error.message });
    }
});


router.patch('/produtos/:id_produtos', async (req, res) => {
    const { id_produtos } = req.params;
    const { nome, preco, url_imagem, link_produto, categoria, frete_gratis, descricao } = req.body;

    try {
        const verificar = await BD.query(
            'SELECT * FROM produtos WHERE id_produtos = $1',
            [id_produtos]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({ message: 'Produto não encontrado' });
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

        if (url_imagem !== undefined) {
            campos.push(`url_imagem = $${contador}`);
            valores.push(url_imagem);
            contador++;
        }

        if (link_produto !== undefined) {
            campos.push(`link_produto = $${contador}`);
            valores.push(link_produto);
            contador++;
        }

        if (categoria !== undefined) {
            campos.push(`categoria = $${contador}`);
            valores.push(categoria);
            contador++;
        }

        if (frete_gratis !== undefined) {
            campos.push(`frete_gratis = $${contador}`);
            valores.push(frete_gratis);
            contador++;
        }

        if (descricao !== undefined) {
            campos.push(`descricao = $${contador}`);
            valores.push(descricao);
            contador++;
        }

        if (campos.length === 0) {
            return res.status(400).json({ message: 'Nenhum campo para atualizar' });
        }

        valores.push(id_produtos);

        const comando = `
            UPDATE produtos 
            SET ${campos.join(', ')} 
            WHERE id_produtos = $${contador}
        `;

        await BD.query(comando, valores);

        return res.status(200).json('Produto atualizado com sucesso');
    } catch (error) {
        console.error('Erro ao atualizar produto', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
});

// Deletar 
router.delete('/produtos/:id_produtos', async (req, res) => {
    const { id_produtos } = req.params;

    try {
        const verificar = await BD.query(
            'SELECT * FROM produtos WHERE id_produtos = $1',
            [id_produtos]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({ message: 'Produto não encontrado' });
        }

        await BD.query(
            'DELETE FROM produtos WHERE id_produtos = $1',
            [id_produtos]
        );

        return res.status(200).json({ message: 'Produto removido com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar produto:', error.message);
        return res.status(500).json({ message: 'Erro ao deletar produto' });
    }
});

export default router;