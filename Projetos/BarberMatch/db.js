import { Pool } from 'pg';

// const BD = new Pool({
//     user: 'postgres',
//     host: 'localhost',
//     password: 'admin',
//     database: 'API_BarberMatch',
//     port: 5432

// })

//utilizando banco do Supabase
const BD = new Pool ({
   connectionString: "postgres://postgres.umbwddmhwqipwssvuxlm:WCaLkGQ5TTtdOnc6@aws-1-us-east-1.pooler.supabase.com:5432/postgres",
  ssl:{rejectUnauthorized: false}
})

const testarConexao = async () =>{
try{
    const cliente = await BD.connect(); // Realiza a conexão
    console.log('Conexão estabelecida');
    cliente.release(); // Libera a conexão
}catch(error){
    console.error('Erro ao conectar com o banco', error.message);
   }
 }
 
 export {BD, testarConexao}