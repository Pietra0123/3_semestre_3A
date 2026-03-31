import { estilos } from "../styles/Aula03_Login_Estilos"

const Aula03_Login = () => {
    return(
    <div style={estilos.loginConteudo}>
    <div style={estilos.loginCaixa}>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbde4nriDD9cTH89oI4wefdHBvHXZtappHGA&s" alt="" style={estilos.logo}/>
    <h2>Login</h2>
    <div style={estilos.grupoInput}>
   <label style={estilos.label}>Email</label>
   <input type="text" style={estilos.input} placeholder='Digite seu email'/>
    </div>
   <div style={estilos.grupoInput}>
     <label style={estilos.label}>Senha</label>
            <input type="password" style={estilos.input} placeholder='Digite sua senha'/>
        </div>
        <button style={estilos.botaoLogin}>Entrar</button>
        </div>
     </div>
    )
}

export default Aula03_Login 