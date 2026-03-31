import { Router } from "express";
import { BD } from "../../db.js";

const router = Router();

//Endpoint para listar todos os departamentos
router.get('/departamentos', async(req, res) =>{
    try{
        const comando = `SELECT * FROM DEPARTAMENTOS`
        const departamentos = await BD.query(comando)
        return res.status(200).json(departamentos.rows)
    }
    catch(error){
        console.error('Erro ao listar departamentos', error.message);
        return res.status(500).json({error: 'Erro ao listar departamentos'});
    }
})

//Endpoint para adicionar um novo departamento
router.post('/departamentos', async(req, res) => {
    const {nome, descricao} = req.body;

    try{
        const comando = `INSERT INTO DEPARTAMENTOS(nome, descricao)
                        VALUES($1, $2)`
        const valores = [nome, descricao]

        console.log(comando);
        console.log(valores);

        await BD.query(comando, valores);
        return res.status(201).json("Departamento cadastrado com sucesso!");
    }catch(error){
        console.error('Erro ao cadastrar departamento', error.message);
        return res.status(500).json({error: 'Erro ao cadastrar departamento'})
    }
})

router.put('/departamentos/:id_departamento', async(req, res) =>{
    const {id_departamento} = req.params;
    const {nome, descricao} = req.body;
    
    try{
        const verificaDepartamento = await BD.query(
            'SELECT * FROM DEPARTAMENTOS WHERE id_departamento = $1',
            [id_departamento]
        )
        
        if(verificaDepartamento.rows.length === 0){
            return res.status(404).json({message: 'Departamento nao encontrado'})
        }

        const comando = `
            UPDATE DEPARTAMENTOS 
            SET nome = $1, descricao = $2 
            WHERE id_departamento = $3
        `;

        const valores = [nome, descricao, id_departamento]

        await BD.query(comando, valores);

        return res.status(200).json('Departamento atualizado com sucesso');
    }catch(error){
        console.error('Erro ao atualizar departamento', error.message);
        return res.status(500).json({error: 'Erro ao atualizar departamento'})
    }
})

router.patch('/departamentos/:id_departamento', async(req, res) =>{
    const { id_departamento } = req.params;
    const {nome, descricao} = req.body;

    try{
        const verificarDepartamento = await BD.query(
            'SELECT * FROM DEPARTAMENTOS WHERE id_departamento = $1',
            [id_departamento]
        );

        if(verificarDepartamento.rows.length === 0){
            return res.status(404).json({message: 'Departamento nao encontrado'})
        }

        const campos = []
        const valores = []
        let contador = 1

        if(nome !== undefined){
            campos.push(`nome = $${contador}`)
            valores.push(nome)
            contador++;
        }

        if(descricao !== undefined){
            campos.push(`descricao = $${contador}`)
            valores.push(descricao)
            contador++;
        }

        if(campos.length === 0){
            return res.status(400).json({message: 'Nenhum campo para atualizar'})
        }

        valores.push(id_departamento)

        const comando = `
            UPDATE DEPARTAMENTOS 
            SET ${campos.join(', ')} 
            WHERE id_departamento = $${contador}
        `;

        await BD.query(comando, valores)

        return res.status(200).json("Departamento atualizado com sucesso")
    }catch(error){
        console.error('Erro ao atualizar departamento', error.message);
        return res.status(500).json({error: 'Erro ao atualizar departamento'})
    }
})

router.delete('/departamentos/:id_departamento', async(req, res) =>{
    const { id_departamento } = req.params;

    try {
        const verificarDepartamento = await BD.query(
            'SELECT * FROM DEPARTAMENTOS WHERE id_departamento = $1',
            [id_departamento]
        );

        if(verificarDepartamento.rows.length === 0){
            return res.status(404).json({message: 'Departamento nao encontrado'})
        }

        const comando = 'DELETE FROM DEPARTAMENTOS WHERE id_departamento = $1';

        await BD.query(comando, [id_departamento]);

        return res.status(200).json({message: 'Departamento removido com sucesso'})
    }
    catch(error) {
        console.error('Erro ao deletar departamento:', error.message);
        return res.status(500).json({ message: 'Erro interno no servidor ao tentar deletar' });
    }
})

export default router