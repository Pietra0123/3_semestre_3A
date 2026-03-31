import { useEffect, useState } from "react";
import Aula11_produto from "./Aula11_Produto";

const Aula11_CadastroProdutos = () => {
    const [listaProdutos, setListaProdutos] = useState([
        {
            nome: 'Iphone 16',
            preco: 5065.00,
            linkImagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_809936-MLA96419773842_102025-F.webp',
            linkProduto: 'https://www.mercadolivre.com.br/apple-iphone-16-128-gb-branco-distribuidor-autorizado/p/MLB1040287791?pdp_filters=item_id%3AMLB5120584956&from=gshop&matt_tool=28998204&matt_word=&matt_source=bing&matt_campaign=MLB_ML_BING_AO_CE-SMARTPHONES-ALL_X_PLA_ALLB_TXS_ALL&matt_campaign_id=638649934&matt_ad_group=SMARTPHONES&matt_match_type=e&matt_network=o&matt_device=c&matt_keyword=default&msclkid=f489548b405111546fed3d32cb5395d0&utm_source=bing&utm_medium=cpc&utm_campaign=MLB_ML_BING_AO_CE-SMARTPHONES-ALL_X_PLA_ALLB_TXS_ALL&utm_term=4581252658075436&utm_content=SMARTPHONES',
            categoria: 'Eletrônico',
            freteGratis: true
        },
        {
            nome: 'Xbox Séries S',
            preco: 2685.00,
            linkImagem: 'https://http2.mlstatic.com/D_NQ_NP_2X_816962-MLA99529727794_122025-F.webp',
            linkProduto: 'https://www.mercadolivre.com.br/microsoft-xbox-series-s-512gb-standard-cor-branco/p/MLB23297961?pdp_filters=item_id%3AMLB6210274922&from=gshop&matt_tool=91562990&matt_internal_campaign_id=&matt_word=&matt_source=google&matt_campaign_id=22090193891&matt_ad_group_id=191545542882&matt_match_type=&matt_network=g&matt_device=c&matt_creative=787871501933&matt_keyword=&matt_ad_position=&matt_ad_type=pla&matt_merchant_id=735128761&matt_product_id=MLB23297961-product&matt_product_partition_id=2452780900702&matt_target_id=pla-2452780900702&cq_src=google_ads&cq_cmp=22090193891&cq_net=g&cq_plt=gp&cq_med=pla&gad_source=1&gad_campaignid=22090193891&gbraid=0AAAAAD93qcAV7m-UV9DVjn-K6FPz_esjz&gclid=Cj0KCQjw9-PNBhDfARIsABHN6-1pc-_VeLyH_TQ2KvVJnmxQonXG79EU_86pW02V88PzBi4wPDIsTY8aArf1EALw_wcB',
            categoria: 'Eletrônico',
            freteGratis: false
        },
        {
            nome: 'Bola futvolei',
            preco: 427.49,
            linkImagem: 'https://static.netshoes.com.br/produtos/bola-de-futevolei-ft-5-mikasa/26/972-0029-026/972-0029-026_zoom1.jpg?ts=1773490073&ims=1088x',
            linkProduto: 'https://www.netshoes.com.br/p/bola-de-futevolei-ft5-mikasa-preto+branco-972-0029-026?campaign=netpro_dp_novo_m&gclid=b6e143532642158317402aea590d5120&gclsrc=3p.ds&msclkid=b6e143532642158317402aea590d5120&utm_source=bing&utm_medium=cpc&utm_campaign=SEMYHO_PLAD_1P_FUT_Futebol_PMAX%20-%20%3A%3AN3T%3ANB-BI-TE-00-00-TD%3AN3T%3A%3A&utm_term=2329796420537384&utm_content=Bola_Unissex%20-%20FeedOnly',
            categoria: 'Esporte',
            freteGratis: false
        },
        {
            nome: 'Fenty Skin - Mascara facial',
            preco: 239.00,
            linkImagem: 'https://www.sephora.com.br/dw/image/v2/BFJC_PRD/on/demandware.static/-/Sites-masterCatalog_Sephora/pt_BR/dw111d7ef7/images/hi-res-BR/Merchandising2%20-%20Skin/Fenty%20Skin/840026685740/840026685740.jpg?sw=400&sh=400&sm=fit',
            linkProduto: 'https://www.sephora.com.br/mascara-facial-fenty-skin-dew-n-plump-intense-hydration-face-mask-88995139-88995139.html',
            categoria: 'Beleza',
            freteGratis: false
        },
        {
            nome: 'Colar Life Aspen em Prata 925 com Pedras Incolores, 45cm',
            preco: 1850,
            linkImagem: 'https://lojavivarafsv3.vtexassets.com/arquivos/ids/2494442-1600-1600/Colar-Life-Aspen-em-Prata-925-com-Pedras-Incolores-40cm-112809_1_set.jpg?v=638961348115530000',
            linkProduto: 'https://www.vivara.com.br/colar-life-aspen-em-prata-925-com-pedras-incolores-40cm-cl00002211/p',
            categoria: 'Joia',
            freteGratis: false
        }
    ]);
    const [nomeProduto, setNomeProduto] = useState('');
    const [precoProduto, setPrecoProduto] = useState('');
    const [linkImagem, setLinkImagem] = useState('');
    const [linkProduto, setLinkProduto] = useState('');
    const [categoriaProduto, setCategoriaProduto] = useState('');
    const [freteGratis, setFreteGratis] = useState(false);

    function botaoAdicionar(){
        const novoProduto = {
            "nome": nomeProduto,
            "preco": precoProduto,
            "linkImagem": linkImagem,
            "linkProduto": linkProduto,
            "categoria": categoriaProduto,
            "freteGratis": freteGratis
        }

        const novaListaProdutos = [...listaProdutos, novoProduto]
        setListaProdutos(novaListaProdutos)
        localStorage.setItem('vetorListaPresenca', JSON.stringify(novaListaProdutos))

        setNomeProduto('')
        setPrecoProduto('')
        setLinkProduto('')
        setLinkImagem('')
        setCategoriaProduto('')
        setFreteGratis('')
    }

    useEffect( () => {
        const listaSalva = localStorage.getItem('vetorListaPresenca') || "[]"
    }, [] )

    return (
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            <h1>Cadastro de produtos</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
                <input type="text" placeholder="Nome do produto" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={nomeProduto} onChange={(event) => setNomeProduto(event.target.value)} />
                <input type="number" placeholder="Preço" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={precoProduto} onChange={(event) => setPrecoProduto(event.target.value)} />
                <input type="link" placeholder="Link da imagem" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={linkImagem} onChange={(event) => setLinkImagem(event.target.value)} />
                <input type="link" placeholder="Link do produto" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={linkProduto} onChange={(event) => setLinkProduto(event.target.value)} />
                <select placeholder="Categoria" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }} value={categoriaProduto} onChange={(event) => setCategoriaProduto(event.target.value)}>
                    <option value="">Selecione uma categoria</option>
                    <option value="eletronicos">Eletrônicos</option>
                    <option value="vestuario">Vestuário</option>
                    <option value="livros">Livros</option>
                </select>
                <span>
                    <input type="checkbox" checked={freteGratis} onChange={(event) => setFreteGratis(event.target.checked)} />
                    Frete Grátis
                </span>
                <button style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '10px', borderRadius: '5px' }} onClick={botaoAdicionar}>Adicionar Produto</button>
            </div>

            <hr />
            <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>
            {/* exibindo a lista dos produtos */}
            {
                listaProdutos.map((produto, pos) => (
                    <Aula11_produto key={pos} produtoAtual={produto} />
                ))
            }
            </div>

        </div>
    )

}
export default Aula11_CadastroProdutos
