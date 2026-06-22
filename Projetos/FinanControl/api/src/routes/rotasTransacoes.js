import { Router } from "express";
import { BD } from "../../db.js";
import {autenticarToken} from '../middlewares/autenticacao.js'

const router = Router();

// Listar todas as transações
router.get('/transacoes', async (req, res) => {
    try {
        const comando = `
            SELECT 
                t.id_transacao, 
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro,
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento,
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
        `;

        const transacoes = await BD.query(comando);
        return res.status(200).json(transacoes.rows);
    } catch (error) {
        console.error('Erro ao listar transacoes', error.message);
        return res.status(500).json({ error: 'Erro ao listar transacoes' });
    }
});

// Cadastrar nova transação
router.post('/transacoes', autenticarToken, async (req, res) => {
    const {
        valor,
        descricao,
        data_vencimento,
        data_pagamento,
        tipo,
        id_categoria,
        id_subcategoria
    } = req.body;

    const id_usuario = req.usuario.id_usuario;

    try {
        const comando = `
            INSERT INTO transacoes 
            (valor, descricao, data_registro, data_vencimento, data_pagamento, tipo, id_categoria, id_subcategoria, id_usuario)
            VALUES ($1, $2, NOW(), $3, $4, $5, $6, $7, $8)
        `;

        const valores = [
            valor,
            descricao,
            data_vencimento,
            data_pagamento,
            tipo,
            id_categoria,
            id_subcategoria,
            id_usuario
        ];

        await BD.query(comando, valores);

        return res.status(201).json({ message: 'Transação cadastrada com sucesso.' });
    } catch (error) {
        console.error('Erro ao cadastrar transacao', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar transacao' });
    }
});

// Atualizar completamente (PUT)
router.put('/transacoes/:id_transacao', async (req, res) => {
    const { id_transacao } = req.params;
    const { valor, descricao, data_vencimento, data_pagamento, tipo, id_categoria, id_subcategoria } = req.body;

    try {
        const verificar = await BD.query(
            `SELECT * FROM transacoes WHERE id_transacao = $1`,
            [id_transacao]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({ message: 'Transação não encontrada' });
        }

        const comando = `
            UPDATE transacoes SET 
                valor = $1,
                descricao = $2,
                data_vencimento = $3,
                data_pagamento = $4,
                tipo = $5,
                id_categoria = $6,
                id_subcategoria = $7
            WHERE id_transacao = $8
        `;

        const valores = [valor, descricao, data_vencimento, data_pagamento, tipo, id_categoria, id_subcategoria, id_transacao];

        await BD.query(comando, valores);

        return res.status(200).json({ message: 'Transação atualizada com sucesso!' });
    } catch (error) {
        console.error('Erro ao atualizar transacao', error.message);
        return res.status(500).json({ error: 'Erro ao atualizar transacao' });
    }
});

// Atualizar parcialmente (PATCH)
router.patch('/transacoes/:id_transacao', async (req, res) => {
    const { id_transacao } = req.params;
    const { valor, descricao, data_vencimento, data_pagamento, tipo, id_categoria, id_subcategoria } = req.body;

    try {
        const verificar = await BD.query(
            `SELECT * FROM transacoes WHERE id_transacao = $1`,
            [id_transacao]
        );

        if (verificar.rows.length === 0) {
            return res.status(404).json({ message: 'Transação não encontrada' });
        }

        const campos = [];
        const valores = [];
        let contador = 1;

        if (valor !== undefined) {
            campos.push(`valor = $${contador++}`);
            valores.push(valor);
        }
        if (descricao !== undefined) {
            campos.push(`descricao = $${contador++}`);
            valores.push(descricao);
        }
        if (data_vencimento !== undefined) {
            campos.push(`data_vencimento = $${contador++}`);
            valores.push(data_vencimento);
        }
        if (data_pagamento !== undefined) {
            campos.push(`data_pagamento = $${contador++}`);
            valores.push(data_pagamento);
        }
        if (tipo !== undefined) {
            campos.push(`tipo = $${contador++}`);
            valores.push(tipo);
        }
        if (id_categoria !== undefined) {
            campos.push(`id_categoria = $${contador++}`);
            valores.push(id_categoria);
        }
        if (id_subcategoria !== undefined) {
            campos.push(`id_subcategoria = $${contador++}`);
            valores.push(id_subcategoria);
        }

        if (campos.length === 0) {
            return res.status(400).json({ message: 'Nenhum campo a atualizar' });
        }

        valores.push(id_transacao);

        const comando = `
            UPDATE transacoes 
            SET ${campos.join(', ')} 
            WHERE id_transacao = $${contador}
        `;

        await BD.query(comando, valores);

        return res.status(200).json({ message: 'Transação atualizada com sucesso!' });
    } catch (error) {
        console.error('Erro ao atualizar transacao', error.message);
        return res.status(500).json({ error: 'Erro interno do servidor: ' + error.message });
    }
});

// Deletar transação (hard delete)
router.delete('/transacoes/:id_transacao', async (req, res) => {
    const { id_transacao } = req.params;

    try {
        await BD.query(
            `DELETE FROM transacoes WHERE id_transacao = $1`,
            [id_transacao]
        );

        return res.status(200).json({ message: 'Transação removida com sucesso' });
    } catch (error) {
        console.error('Erro ao remover transacao', error.message);
        return res.status(500).json({ error: 'Erro interno do servidor: ' + error.message });
    }
});

//Listando transacoes por tipo (E ou S)
router.get('/transacoes/tipo/:tipo', async(req, res) => {
    const {tipo} = req.params;
    try{
        if(tipo != 'E' && tipo !== 'S'){
            return res.status(400).json({message:'Tipo invalido. Use E para entrada e S para saida'})
        } 
                const comando = `
            SELECT 
                t.id_transacao, 
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro,
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento,
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.tipo = $1
            ORDER BY t.data_registro DESC 
        `;

        const transacoes = await BD.query(comando, [tipo]);
        return res.status(200).json(transacoes.rows);
  
    }catch(error){
    console.error('Erro ao listar transacao', error.message)
    return res.status(500).json({message: "Erro interno no servidor" + error.message})
    }
})

// Buscar por categoria (id_categoria)
router.get('/transacoes/categoria/:id_categoria', async (req, res) => {
    const { id_categoria } = req.params;

    try {
        const comando = `
            SELECT 
                t.id_transacao, 
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro,
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento,
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.id_categoria = $1
            ORDER BY t.data_registro DESC
        `;

        const resultado = await BD.query(comando, [id_categoria]);

        return res.status(200).json(resultado.rows);

    } catch (error) {
        console.error('Erro ao buscar por categoria', error.message);
        return res.status(500).json({ error: 'Erro interno do servidor' });
    }
});


// Buscar por subcategoria (id_subcategoria)
router.get('/transacoes/subcategoria/:id_subcategoria', async (req, res) => {
    const { id_subcategoria } = req.params;

    try {
        const comando = `
            SELECT 
                t.id_transacao, 
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro,
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento,
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.id_subcategoria = $1
            ORDER BY t.data_registro DESC
        `;

        const resultado = await BD.query(comando, [id_subcategoria]);

        return res.status(200).json(resultado.rows);

    } catch (error) {
        console.error('Erro ao buscar por subcategoria', error.message);
        return res.status(500).json({ error: 'Erro interno do servidor' });
    }
});

router.get('/transacoes/periodo', async(req, res) => {
    const {inicio, fim} = req.query;
    //quando a query for acionada, a informação é enviada: ? inicio=01/04/2026&fim=13/04/2026
   
     try{
        if(!inicio || !fim ){
            return res.status(400).json({message:'Informe as datas de inicio e fim do periodo'})
        }
        //cria uma variavel para enviar o comando sql
                const comando = `
            SELECT
                t.id_transacao,
                t.valor,
                t.descricao,
                TO_CHAR(t.data_registro, 'DD/MM/YYYY') AS data_registro,
                TO_CHAR(t.data_vencimento, 'DD/MM/YYYY') AS data_vencimento,
                TO_CHAR(t.data_pagamento, 'DD/MM/YYYY') AS data_pagamento,
                t.tipo,
                c.nome AS nome_categoria,
                s.nome AS nome_subcategoria
            FROM transacoes t
            LEFT JOIN categorias c ON t.id_categoria = c.id_categoria
            LEFT JOIN subcategorias s ON t.id_subcategoria = s.id_subcategoria
            WHERE t.data_registro BETWEEN TO_DATE($1, 'DD/MM/YYYY') AND TO_DATE($2, 'DD/MM/YYYY')
            ORDER BY t.data_registro DESC
        `;

        const transacoes = await BD.query(comando, [inicio, fim]);
        //retorno para a pagina, o json com os dados
        //buscados do sql
        return res.status(200).json(transacoes.rows);//200 ok
 
    }catch(error){
    console.error('Erro ao listar transacao', error.message)
    return res.status(500).json({message: "Erro interno no servidor" + error.message})
    }
})

//Agendar compromissos, trabalhando com limites de datas e horarios
router.post('/transacoes/agendar', autenticarToken, async(req, res) => {
    const {valor, descricao, data_vencimento, data_pagamento, tipo,
        id_subcategoria, id_categoria} = req.body

    const id_usuario = req.id_usuario
    try{
      const consulta = `
          SELECT id_transacao FROM transacoes
          WHERE data_vencimento = TO_DATE($1, 'DD/MM/YYYY)
          AND id_categoria = $2
          AND id_usuario = $3
      `
      const conflito = await BD.query(consulta, [data_vencimento, id_categoria, id_usuario])

      if(conflito.rows.length > 0){
        return res.status(409).json({
            message: 'Já existe um agendamento nesta categoria e nesta data '
        })
      }

      const comando = `(valor, descricao, data_registro, data_vencimento,
         data_pagamento, tipo, id_categoria, id_subcategoria, id_usuario)
         VALUES ($1, $2, $3, $4, $5, $6, $7 )
      `
      const valores = [valor, descricao, data_vencimento, data_pagamento,
      tipo, id_categoria, id_subcategoria, id_usuario]

      await BD.query(comando, valores);
      return res.status(201).json({message: "agendamento realizado com sucesso!"})

    }catch(error){
          console.error('Erro no agendamento', error.message)
          return res.status(500).json({error: 'Verifique o formato das datas'})

    }
} )

export default router;