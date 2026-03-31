import express from 'express';
import {testarConexao} from './db.js'
//importando rotas
import rotasUsuarios from './src/routes/rotasUsuarios.js'
import rotasCategorias from './src/routes/rotasCategorias.js'
import rotasSubcategorias from './src/routes/rotasSubcategorias.js'

//usando swagger
import swaggerUi from 'swagger-ui-express'
import documentacao from './config/swagger.js'
import cors from 'cors'

const app = express();
app.use(express.json());
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(documentacao))

//biblioteca para permitir a conexao entre front e api
app.use(cors())

app.get('/', async(req, res) => {
    await testarConexao();
    res.status(200).json("Api funcionando");
  res.redirect('/swagger')
 })

//Utilizando rotas
app.use(rotasUsuarios);
app.use(rotasCategorias);
app.use(rotasSubcategorias);

const porta = 3000;
app.listen(porta, () =>{
    console.log(`http://localhost:${porta}`)
})
