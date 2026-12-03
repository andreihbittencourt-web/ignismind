import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppProvider } from './state'
import { pararFala } from './components'
import { BoasVindas, DisciplinaPage, Login, Mapeamento, Painel } from './pages'
import { Splash } from './splash'

function AoTrocarDeTela() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    pararFala()
  }, [pathname])
  return null
}

export default function App() {
  return (
    <AppProvider>
      <Splash />
      <HashRouter>
        <AoTrocarDeTela />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/boas-vindas" element={<BoasVindas />} />
          <Route path="/mapeamento" element={<Mapeamento />} />
          <Route path="/painel" element={<Painel />} />
          <Route path="/disciplina/:slug" element={<DisciplinaPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  )
}
