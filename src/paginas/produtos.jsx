import { useEffect, useState } from "react"

export default function Produtos({navegar, usuarioLogado}){
    const [produtos, setProdutos] = useState([])
    const [modal, setModal] = useState(false)
    const [nome, setNome] = useState('')
    const [descricao, setDescricao] = useState('')
    const [preco, setPreco] = useState('')
    const [imagemUrl, setImagemUrl] = useState('')

    useEffect(() => {
        buscarProdutos()
    }, [])

    const buscarProdutos = async () => {
        const resultado = await fetch('http://localhost:3000/produtos')
        const data = await resultado.json()
        console.log(data);
        setProdutos(data)
    }

    const criarProduto = async () => {
        const resultado = await fetch('http://localhost:3000/produtos', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({nome, descricao, preco, imagem_url: imagemUrl})
        })
        const data = await resultado.json()
        console.log(data);
        if (!resultado.ok) {
            alert(data.error)
        } else {
            setNome('')
            setDescricao('')
            setPreco('')
            setImagemUrl('')
            setModal(false)
            buscarProdutos()
        }
    }

    const deletarProduto = async (produto) => {
        const resultado = await fetch(`http://localhost:3000/produtos/${produto.id}`, {
            method: 'DELETE'
        })
        buscarProdutos()
    }

    return (
        <div>
            <h1>Produtos</h1>

            <button onClick={() => navegar('usuarios')}>Usuários</button>
            <button onClick={() => navegar('perfil')}>Meu Perfil</button>
            {usuarioLogado && usuarioLogado.perfil === 'adm' && (
                <button onClick={() => setModal(true)}>Novo Produto</button>
            )}

            <hr />

            <ul>
                {produtos.map((produto) => (
                    <li key={produto.id}>
                        <img src={produto.imagem_url} alt={produto.nome} width="150" />
                        <br />
                        {produto.nome}
                        <br />
                        R$ {produto.preco}
                        <br />
                        {usuarioLogado && usuarioLogado.perfil === 'adm' && (
                            <button onClick={() => deletarProduto(produto)}>deletar</button>
                        )}
                    </li>
                ))}
            </ul>

            {modal && (
                <div className="fundo-modal">
                    <div className="modal-content">
                        <h1>Novo Produto</h1>
                        <input type="text" id="nome"
                        placeholder="digite o nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        />
                        <input type="text" id="descricao"
                        placeholder="digite a descrição"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        />
                        <input type="text" id="preco"
                        placeholder="digite o preço"
                        value={preco}
                        onChange={(e) => setPreco(e.target.value)}
                        />
                        <input type="text" id="imagemUrl"
                        placeholder="digite a url da imagem"
                        value={imagemUrl}
                        onChange={(e) => setImagemUrl(e.target.value)}
                        />
                        <button onClick={() => setModal(false)}>fechar</button>
                        <button onClick={() => criarProduto()}>salvar</button>
                    </div>
                </div>
            )}
        </div>
    )
}