import { useState } from 'react'
import './App.css'
import Cadastro from './paginas/Cadastro'
import Login from './paginas/Login'
import Usuarios from './paginas/Usuarios'
import Produtos from './paginas/Produtos'
import Perfil from './paginas/Perfil'

function App() {
  const [tela, setTela] = useState('login')
  const [usuarioLogado, setUsuarioLogado] = useState(null)

  const trocarDeTela = (pagina) => {
    setTela(pagina)
  }

  const renderizar = () => {
    if (tela === 'produtos') {
      return <Produtos navegar={trocarDeTela} usuarioLogado={usuarioLogado}/>
    } else if (tela === 'usuarios') {
      return <Usuarios navegar={trocarDeTela} usuarioLogado={usuarioLogado}/>
    } else if (tela === 'perfil') {
      return <Perfil navegar={trocarDeTela} usuarioLogado={usuarioLogado}/>
    } else if (tela === 'login') {
      return <Login navegar={trocarDeTela} onLogin={setUsuarioLogado}/>
    } else if(tela === 'cadastro') {
      return <Cadastro navegar={trocarDeTela}/>
    } else{
      return <Login navegar={trocarDeTela} onLogin={setUsuarioLogado}/>
    }
  }

  return (
    <>
      {renderizar()}
    </>
  )
}

export default App