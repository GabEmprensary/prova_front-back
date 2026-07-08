export default function Perfil({usuarioLogado, navegar}){
    if (!usuarioLogado) {
        return (
            <div>
                <p>Você não está logado.</p>
                <button onClick={() => navegar('login')}>Ir para login</button>
            </div>
        )
    }

    return (
        <div>
            <h1>Meu Perfil</h1>
            <p>Nome: {usuarioLogado.nome}</p>
            <p>Email: {usuarioLogado.email}</p>
            <p>Perfil: {usuarioLogado.perfil}</p>
            <button onClick={() => navegar('produtos')}>Voltar</button>
        </div>
    )
}