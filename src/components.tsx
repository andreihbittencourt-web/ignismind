import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from './state'

export function Logo({ to = '/' }: { to?: string }) {
  return (
    <Link to={to} className="logo" aria-label="IgnisMind, ir para o início">
      <span className="logo-icon" aria-hidden="true">🔥</span>
      <span className="logo-text">IgnisMind</span>
    </Link>
  )
}

/* ---------- Leitura por voz ---------- */

export function falar(texto: string, onEnd?: () => void) {
  if (!('speechSynthesis' in window)) return false
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(texto)
  u.lang = 'pt-BR'
  u.rate = 0.95
  const voz = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('pt'))
  if (voz) u.voice = voz
  if (onEnd) u.onend = onEnd
  window.speechSynthesis.speak(u)
  return true
}

export function pararFala() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}

function textoDaTela() {
  const main = document.getElementById('conteudo')
  return (main?.innerText ?? '').replace(/\s+\n/g, '\n').slice(0, 4000)
}

/* ---------- Instalar app (PWA) ---------- */

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }

export function useInstall() {
  const [evt, setEvt] = useState<BIPEvent | null>(null)
  const [instalado, setInstalado] = useState(
    () => window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true,
  )
  useEffect(() => {
    const h = (e: Event) => {
      e.preventDefault()
      setEvt(e as BIPEvent)
    }
    const done = () => setInstalado(true)
    window.addEventListener('beforeinstallprompt', h)
    window.addEventListener('appinstalled', done)
    return () => {
      window.removeEventListener('beforeinstallprompt', h)
      window.removeEventListener('appinstalled', done)
    }
  }, [])
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent)
  return { evt, instalado, ios, limpar: () => setEvt(null) }
}

export function InstallButton() {
  const { evt, instalado, ios, limpar } = useInstall()
  const [ajuda, setAjuda] = useState(false)
  if (instalado) return null
  const clicar = async () => {
    if (evt) {
      await evt.prompt()
      await evt.userChoice
      limpar()
    } else setAjuda(true)
  }
  return (
    <>
      <button type="button" className="btn btn-ghost install-btn" onClick={clicar}>
        📲 Instalar app
      </button>
      {ajuda && (
        <Modal titulo="Instalar o IgnisMind" onClose={() => setAjuda(false)}>
          {ios ? (
            <ol className="lista-passos">
              <li>Abra esta página no <strong>Safari</strong>.</li>
              <li>Toque em <strong>Compartilhar</strong> (quadrado com seta para cima).</li>
              <li>Escolha <strong>Adicionar à Tela de Início</strong>.</li>
            </ol>
          ) : (
            <ol className="lista-passos">
              <li>Abra esta página no <strong>Chrome</strong> do celular.</li>
              <li>Toque no menu <strong>⋮</strong> no canto superior.</li>
              <li>Escolha <strong>Instalar app</strong> ou <strong>Adicionar à tela inicial</strong>.</li>
            </ol>
          )}
        </Modal>
      )}
    </>
  )
}

/* ---------- Modal ---------- */

export function Modal({ titulo, children, onClose }: { titulo: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.focus()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onClose])
  return (
    <div className="modal-fundo" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={titulo} tabIndex={-1} ref={ref} onClick={(e) => e.stopPropagation()}>
        <div className="modal-topo">
          <h2>{titulo}</h2>
          <button type="button" className="btn-icone" onClick={onClose} aria-label="Fechar">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

/* ---------- Painel de acessibilidade ---------- */

function A11yPanel({ onClose }: { onClose: () => void }) {
  const { a11y, setA11y } = useApp()
  return (
    <Modal titulo="Acessibilidade" onClose={onClose}>
      <p className="rotulo">Aparência</p>
      <div className="grupo-botoes" role="radiogroup" aria-label="Aparência">
        {(
          [
            ['claro', '☀️ Modo Claro'],
            ['escuro', '🌙 Modo Escuro'],
            ['contraste', '◑ Alto Contraste'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={a11y.tema === id}
            className={`chip ${a11y.tema === id ? 'ativo' : ''}`}
            onClick={() => setA11y((a) => ({ ...a, tema: id }))}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="rotulo">Tamanho da letra</p>
      <div className="linha-fonte">
        <button type="button" className="btn btn-ghost" aria-label="Diminuir letra" onClick={() => setA11y((a) => ({ ...a, fonte: Math.max(85, a.fonte - 10) }))}>A−</button>
        <span aria-live="polite">{a11y.fonte}%</span>
        <button type="button" className="btn btn-ghost" aria-label="Aumentar letra" onClick={() => setA11y((a) => ({ ...a, fonte: Math.min(150, a.fonte + 10) }))}>A+</button>
      </div>
      <label className="toggle">
        <input type="checkbox" checked={a11y.espacamento} onChange={(e) => setA11y((a) => ({ ...a, espacamento: e.target.checked }))} />
        Maior espaçamento de leitura
      </label>
      <label className="toggle">
        <input type="checkbox" checked={a11y.menosAnimacoes} onChange={(e) => setA11y((a) => ({ ...a, menosAnimacoes: e.target.checked }))} />
        Menos animações (Modo Calmo)
      </label>
      <label className="toggle">
        <input type="checkbox" checked={a11y.somAbertura} onChange={(e) => setA11y((a) => ({ ...a, somAbertura: e.target.checked }))} />
        Som na abertura do app
      </label>
      <div className="modal-rodape">
        <InstallButton />
      </div>
    </Modal>
  )
}

/* ---------- Barra superior com acessibilidade e leitura ---------- */

export function TopBar({ children }: { children?: ReactNode }) {
  const [painel, setPainel] = useState(false)
  const [lendo, setLendo] = useState(false)
  const ler = () => {
    if (lendo) {
      pararFala()
      setLendo(false)
      return
    }
    if (falar(textoDaTela(), () => setLendo(false))) setLendo(true)
  }
  return (
    <>
      <a href="#conteudo" className="pular">Pular para o conteúdo</a>
      <header className="topbar">
        <div className="topbar-esq">{children ?? <Logo />}</div>
        <div className="topbar-dir">
          <button type="button" className="btn btn-ghost btn-topo" onClick={ler} aria-pressed={lendo} aria-label={lendo ? 'Parar leitura' : 'Ler a tela'}>
            <span aria-hidden="true">{lendo ? '⏹' : '🔊'}</span>
            <span className="rotulo-btn">{lendo ? 'Parar leitura' : 'Ler a tela'}</span>
          </button>
          <button type="button" className="btn btn-ghost btn-topo" onClick={() => setPainel(true)} aria-haspopup="dialog" aria-label="Acessibilidade">
            <span aria-hidden="true">♿</span>
            <span className="rotulo-btn">Acessibilidade</span>
          </button>
        </div>
      </header>
      {painel && <A11yPanel onClose={() => setPainel(false)} />}
    </>
  )
}

/* ---------- Pergunta de ajuda por voz ---------- */

export function VozPrompt() {
  const [aberto, setAberto] = useState(() => sessionStorage.getItem('ignis.voz') !== 'ok')
  if (!aberto) return null
  const fechar = () => {
    sessionStorage.setItem('ignis.voz', 'ok')
    setAberto(false)
  }
  return (
    <div className="voz-prompt" role="region" aria-label="Ajuda por voz">
      <p><strong>Precisa de ajuda por voz?</strong> Você gostaria de ouvir o conteúdo desta tela?</p>
      <div className="grupo-botoes">
        <button type="button" className="btn btn-primario" onClick={() => { falar(textoDaTela()); fechar() }}>Sim, ler esta tela</button>
        <button type="button" className="btn btn-ghost" onClick={fechar}>Agora não</button>
      </div>
    </div>
  )
}

export function Rodape() {
  return (
    <footer className="rodape">
      IgnisMind • Protótipo de adaptação cognitiva e acessibilidade no EAD. Conteúdos ilustrativos para demonstração.
    </footer>
  )
}
