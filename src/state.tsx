import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { RITMOS } from './data'

export type Perfil = {
  nome: string
  universidade: string
  absorcao: string[]
  ritmo: string
  rotina: string[]
  tempoFoco: string
  travas: string[]
  condicoes: string[]
  gamificacao: boolean
  relato: string
  mapeado: boolean
}

export type A11y = {
  tema: 'claro' | 'escuro' | 'contraste'
  fonte: number
  espacamento: boolean
  menosAnimacoes: boolean
  somAbertura: boolean
}

const PERFIL_INICIAL: Perfil = {
  nome: '',
  universidade: '',
  absorcao: [],
  ritmo: '',
  rotina: [],
  tempoFoco: '',
  travas: [],
  condicoes: [],
  gamificacao: true,
  relato: '',
  mapeado: false,
}

const A11Y_INICIAL: A11y = { tema: 'claro', fonte: 100, espacamento: false, menosAnimacoes: false, somAbertura: true }

function usePersisted<T>(key: string, inicial: T) {
  const [v, setV] = useState<T>(() => {
    try {
      const s = localStorage.getItem(key)
      return s ? { ...inicial, ...JSON.parse(s) } : inicial
    } catch {
      return inicial
    }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v])
  return [v, setV] as const
}

type Ctx = {
  perfil: Perfil
  setPerfil: (p: Perfil | ((p: Perfil) => Perfil)) => void
  a11y: A11y
  setA11y: (a: A11y | ((a: A11y) => A11y)) => void
  sair: () => void
}

const AppCtx = createContext<Ctx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [perfil, setPerfil] = usePersisted('ignis.perfil', PERFIL_INICIAL)
  const [a11y, setA11y] = usePersisted('ignis.a11y', A11Y_INICIAL)

  useEffect(() => {
    const r = document.documentElement
    r.dataset.tema = a11y.tema
    r.style.fontSize = `${a11y.fonte}%`
    r.classList.toggle('espacamento', a11y.espacamento)
    r.classList.toggle('menos-animacoes', a11y.menosAnimacoes)
  }, [a11y])

  return (
    <AppCtx.Provider value={{ perfil, setPerfil, a11y, setA11y, sair: () => setPerfil(PERFIL_INICIAL) }}>
      {children}
    </AppCtx.Provider>
  )
}

export function useApp() {
  const c = useContext(AppCtx)
  if (!c) throw new Error('useApp fora do provider')
  return c
}

export function sigla(universidade: string) {
  return universidade.split(' - ')[0] || 'Sua universidade'
}

export function focoLabel(p: Perfil) {
  return RITMOS.find((r) => r.id === p.ritmo)?.foco ?? p.tempoFoco ?? '15–20 minutos'
}

export function modoAdaptado(p: Perfil) {
  const partes: string[] = []
  if (p.ritmo === 'curto') partes.push('Blocos Curtos')
  if (p.ritmo === 'medio') partes.push('Blocos Médios')
  if (p.absorcao.includes('resumo')) partes.push('Resumos')
  if (p.absorcao.includes('mapa') || p.absorcao.includes('video')) partes.push('Visual')
  if (p.absorcao.includes('audio')) partes.push('Áudio')
  if (p.absorcao.includes('pratica')) partes.push('Prática')
  return partes.length ? partes.join(' + ') : 'Personalizado'
}

/** Formato inicial sugerido para a aula a partir do perfil. */
export function formatoInicial(p: Perfil) {
  const ordem = ['resumo', 'audio', 'mapa', 'pratica', 'original'] as const
  const preferido = ordem.find((f) => p.absorcao.includes(f))
  return preferido ?? 'resumo'
}
