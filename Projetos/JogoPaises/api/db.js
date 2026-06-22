import {Pool}  from 'pg'

// conexão local - PGADMIN
// const BD = new Pool({
//     user: 'postgres',
//     host: 'localhost',
//     password: 'admin',
//     database: 'bd_jogo_bandeiras3A',
//     port: 5432,
    
// });

//utilizando banco do Supabase
const BD = new Pool ({
   connectionString: "postgres://postgres.nsulccgditqubtmqywao:rC3ULnR9bj0fcTzT@aws-1-us-east-1.pooler.supabase.com:5432/postgres",
  ssl:{rejectUnauthorized: false}
})

const testarConexao = async () =>{
    try{
        const cliente = await BD.connect();
        console.log('Conexao estabelecida'),
        cliente.release();//libera conexao
    }catch {
        console.error('Erro ao conecta com o banco', error.menssage)
    }
}

export {BD, testarConexao}