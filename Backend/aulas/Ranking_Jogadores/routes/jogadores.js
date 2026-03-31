import express from 'express';
import RankingController from '../controllers/RankingController.js';

const router = express.Router();

router.get('/jogadores', RankingController.listar);
router.post('/jogadores', RankingController.adicionar);


export default router;