import express from 'express';
import {testarConexao} from './db.js'
import cors from 'cors'
import rotasJogo from './src/routes/rotasJogo.js'

const app = express();
app.use(express.json());
// app.use('/swagger', swaggerUi.serve, swaggerUi.setup(documentacao))
//biblioteca para permitir a conexao entre front e api
app.use(cors())
app.use(rotasJogo)

app.get('/', async(req, res) => {
    await testarConexao();
    // res.status(200).json("Api funcionando");
   res.status(200).json("Api Funcionando")
 })

const porta = 3000;
app.listen(porta, () =>{
    console.log(`http://localhost:${porta}`)
})
