import { Router } from "express";
import { BD } from "../../db.js";
import { autenticarToken } from "../middlewares/autenticacao.js";

const router = Router();

// rota unica dashboard
router.get('/dashboard', autenticarToken, async (req, res) => {

    try {

        // 1 - Resumo do mês
        const resumoMes = `
            SELECT
                COALESCE(SUM(s.preco), 0) AS faturamento_total,

                COUNT(
                    CASE
                        WHEN a.status IN ('confirmado', 'concluido')
                        THEN 1
                    END
                ) AS confirmados,

                COUNT(
                    CASE
                        WHEN a.status = 'cancelado'
                        THEN 1
                    END
                ) AS cancelados

            FROM agendamentos a
            INNER JOIN servicos s
                ON a.id_servico = s.id_servico

            WHERE DATE_TRUNC('month', a.data_hora) =
                  DATE_TRUNC('month', CURRENT_DATE)
        `;

        // 2 - Serviços mais procurados
        const servicosMaisProcurados = `
            SELECT
                s.nome,
                COUNT(a.id_agendamento) AS quantidade

            FROM agendamentos a

            INNER JOIN servicos s
                ON a.id_servico = s.id_servico

            GROUP BY s.nome
            ORDER BY quantidade DESC
            LIMIT 5
        `;

        // 3 - Próximos agendamentos
        const proximosAgendamentos = `
            SELECT
                TO_CHAR(a.data_hora, 'DD/MM/YYYY HH24:MI') AS data,
                c.nome AS cliente,
                b.nome AS barbeiro,
                s.nome AS servico

            FROM agendamentos a

            INNER JOIN usuarios c
                ON a.id_cliente = c.id_usuario

            INNER JOIN usuarios b
                ON a.id_barbeiro = b.id_usuario

            INNER JOIN servicos s
                ON a.id_servico = s.id_servico

            WHERE a.data_hora >= NOW()
              AND a.status != 'cancelado'

            ORDER BY a.data_hora ASC
            LIMIT 10
        `;

        // 4 - Fidelidade dos clientes
        const fidelidadeClientes = `
            SELECT
                u.nome,

                COUNT(a.id_agendamento) AS frequencia,

                COALESCE(SUM(s.preco), 0) AS total_gasto

            FROM agendamentos a

            INNER JOIN usuarios u
                ON a.id_cliente = u.id_usuario

            INNER JOIN servicos s
                ON a.id_servico = s.id_servico

            WHERE a.status = 'concluido'

            GROUP BY u.nome
            ORDER BY frequencia DESC
            LIMIT 10
        `;

        // executando queries
        const resResumo = await BD.query(resumoMes);

        const resServicos = await BD.query(servicosMaisProcurados);

        const resAgendamentos = await BD.query(proximosAgendamentos);

        const resFidelidade = await BD.query(fidelidadeClientes);

        // objeto final
        const dashboard = {
            resumoMes: resResumo.rows[0],
            servicosMaisProcurados: resServicos.rows,
            proximosAgendamentos: resAgendamentos.rows,
            fidelidadeClientes: resFidelidade.rows
        };

        return res.status(200).json(dashboard);

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            erro: "Erro ao carregar dashboard"
        });
    }
});

export default router;