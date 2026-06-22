import { Router } from 'express';
import { BD } from '../../db.js';
import jwt from 'jsonwebtoken';
import { autenticarToken } from '../middlewares/autenticacao.js';

const router = Router();
const SECRET_KEY = 'sua_chave_secreta';

router.get('/agendamentos', autenticarToken, async (req, res) => {
    try {
        const comando = `SELECT * FROM agendamentos`

        const agendamentos = await BD.query(comando);

        return res.status(200).json(agendamentos.rows);
    } catch (error) {
        console.error('Erro ao listar agendamentos', error.message);
        return res.status(500).json({ error: 'Erro ao listar agendamentos' })
    }
})

router.post('/agendamentos', autenticarToken, async (req, res) => {
    const { id_cliente, id_servico, data_hora, status } = req.body;
    try {
        const comando = `INSERT INTO AGENDAMENTOS(id_cliente, id_servico,
        data_hora, status) VALUES($1, $2, $3, $4)`
        const valores = [id_cliente, id_servico, data_hora, status];

        await BD.query(comando, valores)
        return res.status(201).json("Agendamento cadastrado.");
    } catch (error) {
        console.error('Erro ao cadastrar agendamento', error.message);
        return res.status(500).json({ error: 'Erro ao cadastrar agendamento' })
    }
})

router.put('/agendamentos/:id_agendamento', autenticarToken, async (req, res) => {
    const { id_agendamento } = req.params;
    const { id_cliente, id_servico, data_hora, status } = req.body;

    try {
        const verificarAgendamento = await BD.query(`SELECT * FROM AGENDAMENTOS
            WHERE id_agendamento = $1`, [id_agendamento]);

        console.log(verificarAgendamento.rows);
        if (verificarAgendamento.rows.length === 0) {
            return res.status(404).json({ message: 'Agendamento não encontrado' })
        }

        const comando = `UPDATE AGENDAMENTOS SET id_cliente = $1, id_servico = $2, data_hora = $3, status = $4 WHERE
        id_agendamento = $5`;
        console.log(comando);
        const valores = [id_cliente, id_servico, data_hora, status, id_agendamento];

        console.log(valores);
        await BD.query(comando, valores);
        return res.status(200).json({ message: 'Agendamento atualizado' });
    } catch (error) {
        console.error('Erro ao buscar agendamento', error.message);
        return res.status(500).json({ error: 'Erro ao buscar agendamento ' + error.message })
    }
})

router.delete('/agendamentos/:id_agendamento', autenticarToken, async (req, res) => {
    const { id_agendamento } = req.params;

    try {
        const comando = `DELETE FROM AGENDAMENTOS WHERE id_agendamento = $1`;
        await BD.query(comando, [id_agendamento]);
        return res.status(200).json({ message: 'Agendamento excluído' });
    } catch (error) {
        console.error('Erro ao excluir agendamento', error.message);
        return res.status(500).json({ error: 'Erro ao excluir agendamento' })
    }
})

//Agendar compromissos, trabalhando com limites de datas e horarios
router.post('/agendamentos/agendar', autenticarToken, async(req, res) => {
    const { id_cliente, id_servico, data_hora, status} = req.body

    const id_usuario = req.id_usuario
    try{
      const horario = `
          SELECT id_agendamentos FROM agendamentos
          WHERE data_hora = TO_DATE($1, 'DD/MM/YYYY)
          AND id_servico = $2
          AND  id_cliente = $3
          AND status = $4
      `
      const conflito = await BD.query(horario, [data_hora, id_servico,  id_cliente, status ])

      if(conflito.rows.length > 0){
        return res.status(409).json({
            message: 'Já existe um agendamento nesta categoria e nesta data '
        })
      }

      const comando = `(id_cliente, id_servico, data_hora, status)
         VALUES ($1, $2, $3, $4 )
      `
      const valores = [ id_cliente, id_servico, data_hora, status]

      await BD.query(comando, valores);
      return res.status(201).json({message: "agendamento realizado com sucesso!"})

    }catch(error){
          console.error('Erro no agendamento', error.message)
          return res.status(500).json({error: 'Verifique o formato das datas'})

    }
} )





export default router;