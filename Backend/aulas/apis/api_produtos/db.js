import  pkg  from 'pg'
const {Pool} = pkg;

const BD = new Pool({
    ConnectionString:
    "//postgres.covzwftruxtkesyadjwg:KNu5rOWgbqkT810A@aws-1-sa-east-1.pooler.supabase.com:6543/postgres",
    ssl: {
        rejectUnauthorized: false
    }
})



// const BD = new Pool({
//     user: 'postgres',
//     host: 'localhost',
//     password: 'admin',
//     database: 'bd_produtos',
//     port: 5432,
//     connectionString: "postgres://postgres.covzwftruxtkesyadjwg:KNu5rOWgbqkT810A@aws-1-sa-east-1.pooler.supabase.com:5432/postgres",
//     ssl:{
//         rejectUnauthorized: false
//     }
// });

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