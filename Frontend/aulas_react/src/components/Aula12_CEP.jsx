import { useState } from "react";

const Aula12_CEP = () => {
    const CEP_FIXO = "16901860";
    const [cep, setCep] = useState("");
    const [endereco, setEndereco] = useState(null);
    const [erro, setErro] = useState("");

    const buscarCep = async () => {
        // const cepLimpo = CEP_FIXO;
        const cepLimpo = cep;
        if (cepLimpo.length !== 8) {
            setErro("Informe um CEP com 8 dígitos.");
            setEndereco(null);
            return;
        }

        try {
            setErro("");
            const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
            const data = await res.json();

            if (data.erro) {
                setErro("CEP não encontrado.");
                setEndereco(null);
                return;
            }

            setEndereco({
                logradouro: data.logradouro,
                bairro: data.bairro,
                cidade: data.localidade,
                estado: data.uf,
            });
        } catch {
            setErro("Erro ao buscar o CEP.");
            setEndereco(null);
        }
    };

    return (
        <div style={{ padding: 16, background: "#fff" }}>
            <h2>Aula 12 - Consulta de CEP</h2>

            <div>
                <input
                    type="text"
                    value={cep}
                    // value={CEP_FIXO}
                    onChange={(e) => setCep(e.target.value)}
                    placeholder="Digite o CEP (somente números)"
                    style={{ padding: 8, width: 160 }}
                />
                <button onClick={buscarCep} style={{ marginLeft: 8, padding: "8px 12px" }}>
                    Buscar
                </button>
            </div>

            {erro && <p style={{ color: "red" }}>{erro}</p>}

            {endereco && (
                <div style={{ marginTop: 12 }}>
                    <p>Logradouro: {endereco.logradouro || "-"}</p>
                    <p>Bairro: {endereco.bairro || "-"}</p>
                    <p>Cidade: {endereco.cidade || "-"}</p>
                    <p>Estado: {endereco.estado || "-"}</p>
                </div>
            )}
        </div>
    );
};




export default Aula12_CEP;