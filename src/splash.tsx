import { useEffect, useState } from 'react'
import { useApp } from './state'

/**
 * Abertura do app: a faísca sobe, a chama acende dentro do ícone, um anel de luz
 * se expande e o nome aparece letra por letra. O som é sintetizado na hora
 * (Web Audio): um "fuuu" de ignição seguido de um acorde brilhante.
 */

const DURACAO_MS = 3200

function tocarSomDeAbertura() {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return
  const ctx = new Ctx()
  // Se o navegador bloquear áudio automático, a animação segue em silêncio.
  ctx.resume().catch(() => {})
  const t0 = ctx.currentTime + 0.05

  const master = ctx.createGain()
  master.gain.value = 0.55
  master.connect(ctx.destination)

  // Eco suave para dar sensação de espaço
  const eco = ctx.createDelay(1)
  eco.delayTime.value = 0.18
  const ecoGanho = ctx.createGain()
  ecoGanho.gain.value = 0.32
  eco.connect(ecoGanho).connect(eco)
  ecoGanho.connect(master)

  // 1) Ignição: ruído filtrado que sobe (0,15s → 1,0s)
  const len = Math.floor(ctx.sampleRate * 1.2)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  const ruido = ctx.createBufferSource()
  ruido.buffer = buf
  const filtro = ctx.createBiquadFilter()
  filtro.type = 'bandpass'
  filtro.Q.value = 1.2
  filtro.frequency.setValueAtTime(300, t0 + 0.15)
  filtro.frequency.exponentialRampToValueAtTime(3200, t0 + 0.95)
  const gRuido = ctx.createGain()
  gRuido.gain.setValueAtTime(0.0001, t0 + 0.15)
  gRuido.gain.exponentialRampToValueAtTime(0.35, t0 + 0.75)
  gRuido.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.15)
  ruido.connect(filtro).connect(gRuido).connect(master)
  ruido.start(t0 + 0.15)
  ruido.stop(t0 + 1.2)

  // 2) Acorde: arpejo rápido que se sustenta (Dó maior com sétima e nona)
  const notas = [523.25, 659.25, 783.99, 987.77, 1174.66]
  notas.forEach((f, i) => {
    const inicio = t0 + 0.95 + i * 0.07
    const fim = t0 + 3.0
    for (const [tipo, vol, detune] of [
      ['sine', 0.16, 0],
      ['triangle', 0.05, 7],
    ] as const) {
      const osc = ctx.createOscillator()
      osc.type = tipo
      osc.frequency.value = f
      osc.detune.value = detune
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, inicio)
      g.gain.exponentialRampToValueAtTime(vol, inicio + 0.04)
      g.gain.exponentialRampToValueAtTime(vol * 0.45, inicio + 0.6)
      g.gain.exponentialRampToValueAtTime(0.0001, fim)
      osc.connect(g)
      g.connect(master)
      g.connect(eco)
      osc.start(inicio)
      osc.stop(fim + 0.05)
    }
  })

  // 3) Grave quente sustentando o acorde
  const grave = ctx.createOscillator()
  grave.type = 'sine'
  grave.frequency.value = 130.81
  const gGrave = ctx.createGain()
  gGrave.gain.setValueAtTime(0.0001, t0 + 0.9)
  gGrave.gain.exponentialRampToValueAtTime(0.22, t0 + 1.05)
  gGrave.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.9)
  grave.connect(gGrave).connect(master)
  grave.start(t0 + 0.9)
  grave.stop(t0 + 3)

  setTimeout(() => ctx.close().catch(() => {}), 3600)
}

export function Splash() {
  const { a11y } = useApp()
  const [visivel, setVisivel] = useState(() => !sessionStorage.getItem('ignis.abertura'))
  const [saindo, setSaindo] = useState(false)

  useEffect(() => {
    if (!visivel) return
    sessionStorage.setItem('ignis.abertura', '1')
    const calmo = a11y.menosAnimacoes || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (a11y.somAbertura) tocarSomDeAbertura()
    const total = calmo ? 1200 : DURACAO_MS
    const t1 = setTimeout(() => setSaindo(true), total - 500)
    const t2 = setTimeout(() => setVisivel(false), total)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, []) // roda só uma vez, quando o app abre

  if (!visivel) return null
  const pular = () => {
    setSaindo(true)
    setTimeout(() => setVisivel(false), 350)
  }
  const nome = 'IgnisMind'

  return (
    <div className={`splash ${saindo ? 'saindo' : ''}`} onClick={pular} role="img" aria-label="IgnisMind — abrindo o aplicativo">
      <div className="splash-palco" aria-hidden="true">
        <span className="splash-faisca" />
        <span className="splash-anel" />
        <div className="splash-icone">
          <span className="splash-chama">🔥</span>
        </div>
        <div className="splash-nome">
          {nome.split('').map((l, i) => (
            <span key={i} style={{ animationDelay: `${1.15 + i * 0.06}s` }}>{l}</span>
          ))}
        </div>
        <p className="splash-frase">Aprendizagem adaptada à sua mente.</p>
      </div>
      <button type="button" className="splash-pular" onClick={pular}>Pular</button>
    </div>
  )
}
