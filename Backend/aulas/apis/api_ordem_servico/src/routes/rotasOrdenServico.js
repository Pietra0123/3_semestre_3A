import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

//Endpoint para listar todas as ordens de serviço
router.get('/ordens-servico', async(req, res) =>{
    try{
        const comando = `SELECT * FROM ORDENS_SERVICO`
        const ordens = await BD.query(comando)
        return res.status(200).json(ordens.rows)
    }
    catch(error){
        console.error('Erro ao listar ordens de serviço', error.message);
        return res.status(500).json({error: 'Erro ao listar ordens de serviço'});
    }
})

//Endpoint para adicionar uma nova ordem de serviço
router.post('/ordens-servico', async(req, res) => {
    const {descricao, status, data_abertura} = req.body;

    try{
        const comando = `INSERT INTO ORDENS_SERVICO(descricao, status, data_abertura)
                        VALUES($1, $2, $3)`
        const valores = [descricao, status, data_abertura]

        console.log(comando);
        console.log(valores);

        await BD.query(comando, valores);
        return res.status(201).json("Ordem de serviço cadastrada com sucesso!");
    }catch(error){
        console.error('Erro ao cadastrar ordem de serviço', error.message);
        return res.status(500).json({error: 'Erro ao cadastrar ordem de serviço'})
    }
})

router.put('/ordens-servico/:id_ordem_servico', async(req, res) =>{
    const {id_ordem_servico} = req.params;
    const {descricao, status, data_abertura} = req.body;
    
    try{
        const verificaOrdem = await BD.query(
            'SELECT * FROM ORDENS_SERVICO WHERE id_ordem_servico = $1',
            [id_ordem_servico]
        )
        
        if(verificaOrdem.rows.length === 0){
            return res.status(404).json({message: 'Ordem de serviço nao encontrada'})
        }

        const comando = `
            UPDATE ORDENS_SERVICO 
            SET descricao = $1, status = $2, data_abertura = $3 
            WHERE id_ordem_servico = $4
        `;

        const valores = [descricao, status, data_abertura, id_ordem_servico]

        await BD.query(comando, valores);

        return res.status(200).json('Ordem de serviço atualizada com sucesso');
    }catch(error){
        console.error('Erro ao atualizar ordem de serviço', error.message);
        return res.status(500).json({error: 'Erro ao atualizar ordem de serviço'})
    }
})

router.patch('/ordens-servico/:id_ordem_servico', async(req, res) =>{
    const { id_ordem_servico } = req.params;
    const {descricao, status, data_abertura} = req.body;

    try{
        const verificarOrdem = await BD.query(
            'SELECT * FROM ORDENS_SERVICO WHERE id_ordem_servico = $1',
            [id_ordem_servico]
        );

        if(verificarOrdem.rows.length === 0){
            return res.status(404).json({message: 'Ordem de serviço nao encontrada'})
        }

        const campos = []
        const valores = []
        let contador = 1

        if(descricao !== undefined){
            campos.push(`descricao = $${contador}`)
            valores.push(descricao)
            contador++;
        }

        if(status !== undefined){
            campos.push(`status = $${contador}`)
            valores.push(status)
            contador++;
        }

        if(data_abertura !== undefined){
            campos.push(`data_abertura = $${contador}`)
            valores.push(data_abertura)
            contador++;
        }

        if(campos.length === 0){
            return res.status(400).json({message: 'Nenhum campo para atualizar'})
        }

        valores.push(id_ordem_servico)

        const comando = `
            UPDATE ORDENS_SERVICO 
            SET ${campos.join(', ')} 
            WHERE id_ordem_servico = $${contador}
        `;

        await BD.query(comando, valores)

        return res.status(200).json("Ordem de serviço atualizada com sucesso")
    }catch(error){
        console.error('Erro ao atualizar ordem de serviço', error.message);
        return res.status(500).json({error: 'Erro ao atualizar ordem de serviço'})
    }
})

router.delete('/ordens-servico/:id_ordem_servico', async(req, res) =>{
    const { id_ordem_servico } = req.params;

    try {
        const verificarOrdem = await BD.query(
            'SELECT * FROM ORDENS_SERVICO WHERE id_ordem_servico = $1',
            [id_ordem_servico]
        );

        if(verificarOrdem.rows.length === 0){
            return res.status(404).json({message: 'Ordem de serviço nao encontrada'})
        }

        const comando = 'DELETE FROM ORDENS_SERVICO WHERE id_ordem_servico = $1';

        await BD.query(comando, [id_ordem_servico]);

        return res.status(200).json({message: 'Ordem de serviço removida com sucesso'})
    }
    catch(error) {
        console.error('Erro ao deletar ordem de serviço:', error.message);
        return res.status(500).json({ message: 'Erro interno no servidor ao tentar deletar' });
    }
})

export default router