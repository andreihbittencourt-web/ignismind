import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import {
  ABSORCAO, CONDICOES, DISCIPLINAS, FORMATOS, RITMOS, ROTINA, TEMPO_FOCO, TRAVAS, UNIVERSIDADES, type Formato,
} from './data'
import { InstallButton, Logo, Rodape, TopBar, VozPrompt, falar, pararFala } from './components'
import { focoLabel, formatoInicial, modoAdaptado, sigla, useApp } from './state'

/* ================= Login ================= */

export function Login() {
  const { perfil, setPerfil } = useApp()
  const nav = useNavigate()
  const [nome, setNome] = useState(perfil.nome || '')
  const [uni, setUni] = useState(perfil.universidade || UNIVERSIDADES[0])
  const [email, setEmail] = useState('')

  const entrar = (nomeFinal: string) => {
    setPerfil((p) => ({ ...p, nome: nomeFinal || 'Estudante', universidade: uni }))
    nav(perfil.mapeado ? '/painel' : '/boas-vindas')
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    entrar(nome || email.split('@')[0])
  }

  return (
    <div className="pagina">
      <TopBar />
      <main id="conteudo" className="login-grid">
        <section className="hero">
          <p className="sobretitulo">Ambiente virtual de aprendizagem</p>
          <h1>Cada mente aprende de um jeito. O seu curso também pode.</h1>
          <p>
            O IgnisMind transforma os materiais oficiais da sua universidade no formato que respeita o seu ritmo, seus
            sentidos e sua forma de pensar.
          </p>
          <p className="selo">🔒 Dados protegidos conforme a LGPD</p>
        </section>
        <section className="cartao login-cartao" aria-labelledby="titulo-login">
          <Logo />
          <p className="muted">Aprendizagem adaptada à sua mente.</p>
          <h2 id="titulo-login">Login institucional</h2>
          <p className="muted">Use a conta fornecida pela sua instituição.</p>
          <form onSubmit={submit} className="form">
            <label>
              Como você prefere ser chamada(o)?
              <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Rafaella" autoComplete="given-name" />
            </label>
            <label>
              Universidade / Instituição de Ensino *
              <select value={uni} onChange={(e) => setUni(e.target.value)}>
                {UNIVERSIDADES.map((u) => <option key={u}>{u}</option>)}
              </select>
            </label>
            <button type="button" className="btn btn-google" onClick={() => entrar(nome || 'Rafaella')}>
              <span aria-hidden="true">G</span> Entrar com Google
            </button>
            <div className="divisor"><span>ou</span></div>
            <label>
              E-mail institucional
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </label>
            <label>
              Senha
              <input type="password" autoComplete="current-password" />
            </label>
            <button type="submit" className="btn btn-primario btn-grande">Acessar Plataforma</button>
            <p className="aviso">Protótipo: nenhum dado é enviado. O login é apenas demonstrativo.</p>
          </form>
          <div className="centro"><InstallButton /></div>
        </section>
      </main>
      <VozPrompt />
      <Rodape />
    </div>
  )
}

/* ================= Boas-vindas ================= */

export function BoasVindas() {
  const { perfil } = useApp()
  if (!perfil.nome) return <Navigate to="/" replace />
  return (
    <div className="pagina">
      <TopBar />
      <main id="conteudo" className="estreito">
        <section className="cartao boas-vindas">
          <p className="sobretitulo">{perfil.universidade}</p>
          <h1>Olá, {perfil.nome}! Que bom ter você aqui.</h1>
          <p>
            Antes de abrir suas disciplinas da {sigla(perfil.universidade)}, o IgnisMind quer conhecer como você aprende
            melhor. Assim, transformamos os materiais da faculdade no formato ideal para o seu ritmo — sem mudar nada na
            grade oficial do curso.
          </p>
          <ul className="lista-pontos">
            <li><strong>Sem julgamentos ou rótulos.</strong> Informar condições é opcional; laudo não é necessário.</li>
            <li><strong>Gamificação sob sua escolha.</strong> Micro-metas adultas ou uma tela limpa.</li>
            <li><strong>Ajuste contínuo.</strong> Se um formato cansar, a plataforma sugere outro.</li>
          </ul>
          <Link to="/mapeamento" className="btn btn-primario btn-grande">Iniciar meu Mapeamento de Aprendizagem</Link>
          <p className="muted centro">~4 minutos</p>
        </section>
      </main>
      <VozPrompt />
      <Rodape />
    </div>
  )
}

/* ================= Mapeamento (7 etapas) ================= */

function Opcao({ ativo, onClick, children, multi }: { ativo: boolean; onClick: () => void; children: string; multi?: boolean }) {
  return (
    <button type="button" role={multi ? 'checkbox' : 'radio'} aria-checked={ativo} className={`opcao ${ativo ? 'ativo' : ''}`} onClick={onClick}>
      <span className="opcao-marca" aria-hidden="true">{ativo ? '✓' : ''}</span>
      {children}
    </button>
  )
}

const alternar = (lista: string[], v: string) => (lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v])

export function Mapeamento() {
  const { perfil, setPerfil } = useApp()
  const nav = useNavigate()
  const [etapa, setEtapa] = useState(1)
  if (!perfil.nome) return <Navigate to="/" replace />
  const total = 7
  const set = (patch: Partial<typeof perfil>) => setPerfil((p) => ({ ...p, ...patch }))

  const conteudo = () => {
    switch (etapa) {
      case 1:
        return (
          <>
            <h2>Como você absorve melhor novos conteúdos?</h2>
            <p className="muted">Escolha quantas opções quiser.</p>
            <div className="opcoes" role="group">
              {ABSORCAO.map((o) => (
                <Opcao key={o.id} multi ativo={perfil.absorcao.includes(o.id)} onClick={() => set({ absorcao: alternar(perfil.absorcao, o.id) })}>{o.label}</Opcao>
              ))}
            </div>
          </>
        )
      case 2:
        return (
          <>
            <h2>Qual seu ritmo ideal de foco?</h2>
            <p className="muted">Escolha uma opção. Você pode mudar quando quiser.</p>
            <div className="opcoes" role="radiogroup">
              {RITMOS.map((o) => <Opcao key={o.id} ativo={perfil.ritmo === o.id} onClick={() => set({ ritmo: o.id })}>{o.label}</Opcao>)}
            </div>
          </>
        )
      case 3:
        return (
          <>
            <h2>Como os estudos cabem no seu dia?</h2>
            <p className="rotulo">Sua rotina diária (quando costuma estudar)</p>
            <div className="opcoes" role="group">
              {ROTINA.map((o) => <Opcao key={o} multi ativo={perfil.rotina.includes(o)} onClick={() => set({ rotina: alternar(perfil.rotina, o) })}>{o}</Opcao>)}
            </div>
            <p className="rotulo">Quanto tempo de foco costuma ter disponível por vez?</p>
            <div className="opcoes" role="radiogroup">
              {TEMPO_FOCO.map((o) => <Opcao key={o} ativo={perfil.tempoFoco === o} onClick={() => set({ tempoFoco: o })}>{o}</Opcao>)}
            </div>
          </>
        )
      case 4:
        return (
          <>
            <h2>O que faz você travar ou se cansar?</h2>
            <p className="muted">Quais situações pesam mais nos seus estudos?</p>
            <div className="opcoes" role="group">
              {TRAVAS.map((o) => <Opcao key={o} multi ativo={perfil.travas.includes(o)} onClick={() => set({ travas: alternar(perfil.travas, o) })}>{o}</Opcao>)}
            </div>
          </>
        )
      case 5:
        return (
          <>
            <h2>Neurodivergência, acessibilidade e contexto</h2>
            <p className="muted">Opcional. Informe somente o que se sentir confortável em compartilhar. Não pedimos laudo: a adaptação vem das suas respostas e do seu uso.</p>
            <div className="opcoes" role="group">
              {CONDICOES.map((o) => <Opcao key={o} multi ativo={perfil.condicoes.includes(o)} onClick={() => set({ condicoes: alternar(perfil.condicoes, o) })}>{o}</Opcao>)}
            </div>
            <p className="selo">🔒 LGPD • uso exclusivo para adaptar sua experiência</p>
          </>
        )
      case 6:
        return (
          <>
            <h2>Deseja ativar a jornada gamificada?</h2>
            <p>
              Ative para transformar módulos em micro-metas, conquistas de maestria e marcos de progresso — <strong>sem
              infantilização</strong> e sem punição por pausas. Desative se preferir uma interface silenciosa e minimalista.
            </p>
            <label className="toggle grande">
              <input type="checkbox" checked={perfil.gamificacao} onChange={(e) => set({ gamificacao: e.target.checked })} />
              {perfil.gamificacao ? 'Jornada gamificada ativa' : 'Interface minimalista'}
            </label>
          </>
        )
      default:
        return (
          <>
            <h2>Algo mais que devamos saber?</h2>
            <label>
              Conte com suas palavras qual a melhor maneira de você aprender ou o que costuma te cansar nos estudos.
              <textarea
                rows={5}
                value={perfil.relato}
                onChange={(e) => set({ relato: e.target.value })}
                placeholder="Ex.: Dou aula de manhã e à tarde e estudo à noite; textos longos me cansam, exemplos práticos me ajudam."
              />
            </label>
          </>
        )
    }
  }

  const avancar = () => {
    if (etapa < total) {
      setEtapa(etapa + 1)
      window.scrollTo(0, 0)
    } else {
      set({ mapeado: true })
      nav('/painel')
    }
  }

  return (
    <div className="pagina">
      <TopBar />
      <main id="conteudo" className="estreito">
        <section className="cartao">
          <p className="sobretitulo">Mapeamento de Aprendizagem • Etapa {etapa} de {total}</p>
          <div className="progresso" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={etapa}>
            <div style={{ width: `${(etapa / total) * 100}%` }} />
          </div>
          {conteudo()}
          <div className="navegacao">
            {etapa > 1 ? <button type="button" className="btn btn-ghost" onClick={() => setEtapa(etapa - 1)}>Voltar</button> : <span />}
            <div className="grupo-botoes">
              {etapa === 5 && <button type="button" className="btn btn-ghost" onClick={avancar}>Pular</button>}
              <button type="button" className="btn btn-primario" onClick={avancar}>
                {etapa === total ? '🚀 Gerar meu Ambiente Adaptado' : 'Continuar'}
              </button>
            </div>
          </div>
        </section>
      </main>
      <Rodape />
    </div>
  )
}

/* ================= Painel ================= */

function CabecalhoApp() {
  const { perfil, setPerfil } = useApp()
  return (
    <div className="cabecalho-app">
      <Logo to="/painel" />
      <span className="chip neutro">{sigla(perfil.universidade)} • Pedagogia</span>
      <button
        type="button"
        className={`chip ${perfil.gamificacao ? 'ativo' : ''}`}
        aria-pressed={perfil.gamificacao}
        aria-label="Modo Gamificado"
        onClick={() => setPerfil((p) => ({ ...p, gamificacao: !p.gamificacao }))}
      >
        🎮 <span className="rotulo-btn">Modo Gamificado</span>
      </button>
    </div>
  )
}

export function Painel() {
  const { perfil, sair } = useApp()
  const nav = useNavigate()
  const [metas, setMetas] = useState({ blocos: 2, casos: 1 })
  if (!perfil.nome) return <Navigate to="/" replace />
  if (!perfil.mapeado) return <Navigate to="/boas-vindas" replace />

  return (
    <div className="pagina">
      <TopBar><CabecalhoApp /></TopBar>
      <main id="conteudo" className="largo">
        <section className="cartao destaque">
          <p className="sobretitulo">Licenciatura em Pedagogia</p>
          <h1>Bom estudo, {perfil.nome}.</h1>
          <p className="frase">O mesmo curso. O seu jeito de aprender.</p>
          <p>
            Os materiais oficiais da {sigla(perfil.universidade)} são a referência: a transmutação reorganiza a apresentação
            em resumos, áudio, mapas e prática, sem alterar os objetivos da disciplina.
          </p>
          <div className="chips">
            <span className="chip ativo">Modo Adaptado: {modoAdaptado(perfil)}</span>
            <span className="chip neutro">⏱ Foco disponível: {focoLabel(perfil)}</span>
            {perfil.condicoes.filter((c) => !c.startsWith('Nenhum')).map((c) => <span key={c} className="chip neutro">🧠 {c}</span>)}
          </div>
          {perfil.relato && <blockquote>“{perfil.relato}”</blockquote>}
          <div className="grupo-botoes">
            <Link to="/mapeamento" className="btn btn-ghost">✎ Revisar meu mapeamento</Link>
            <button type="button" className="btn btn-ghost" onClick={() => { sair(); nav('/') }}>Sair</button>
          </div>
        </section>

        {perfil.gamificacao && (
          <section className="cartao" aria-labelledby="titulo-metas">
            <h2 id="titulo-metas">Micro-metas da semana</h2>
            <p className="muted">Ritmo flexível • sem punição por pausa</p>
            <div className="metas">
              <div className="meta">
                <strong>Leitura em blocos</strong>
                <Barra valor={metas.blocos} max={3} rotulo={`${metas.blocos}/3 blocos`} />
                <button type="button" className="btn btn-ghost" disabled={metas.blocos >= 3} onClick={() => setMetas((m) => ({ ...m, blocos: m.blocos + 1 }))}>✓ Registrar +1 bloco</button>
              </div>
              <div className="meta">
                <strong>Aplicação docente</strong>
                <Barra valor={metas.casos} max={2} rotulo={`${metas.casos}/2 casos`} />
                <button type="button" className="btn btn-ghost" disabled={metas.casos >= 2} onClick={() => setMetas((m) => ({ ...m, casos: m.casos + 1 }))}>✓ Registrar +1 caso</button>
              </div>
            </div>
            <p className="rotulo">Competências em formação</p>
            <div className="chips">
              <span className="chip neutro">🧩 Mediação Cognitiva</span>
              <span className="chip neutro">📚 Desenho Universal</span>
              <span className="chip neutro">🎯 Planejamento Inclusivo</span>
            </div>
          </section>
        )}

        <section aria-labelledby="titulo-disc">
          <h2 id="titulo-disc">Disciplinas da grade oficial</h2>
          <p className="aviso">Conteúdos ilustrativos neste protótipo; os materiais reais da universidade ainda não foram integrados.</p>
          <div className="grade">
            {DISCIPLINAS.map((d) => (
              <Link key={d.slug} to={`/disciplina/${d.slug}`} className="cartao disciplina">
                <span className="chip neutro">Adaptada</span>
                <h3>{d.nome}</h3>
                <p className="muted">{d.professor}</p>
                <p>{d.modulo}</p>
                <p className="muted">{d.aula}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <VozPrompt />
      <Rodape />
    </div>
  )
}

function Barra({ valor, max, rotulo }: { valor: number; max: number; rotulo: string }) {
  return (
    <div className="barra-wrap">
      <div className="progresso" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={valor} aria-label={rotulo}>
        <div style={{ width: `${(valor / max) * 100}%` }} />
      </div>
      <span className="muted">{rotulo}</span>
    </div>
  )
}

/* ================= Disciplina / Aula ================= */

export function DisciplinaPage() {
  const { slug } = useParams()
  const { perfil } = useApp()
  const d = DISCIPLINAS.find((x) => x.slug === slug)
  const [formato, setFormato] = useState<Formato>(() => formatoInicial(perfil))
  const [sugestao, setSugestao] = useState(true)
  const [escolha, setEscolha] = useState<number | null>(null)
  const [tocando, setTocando] = useState(false)
  if (!perfil.nome) return <Navigate to="/" replace />
  if (!d) return <Navigate to="/painel" replace />

  const sugerido: Formato = formato === 'audio' ? 'pratica' : 'audio'
  const nomeFormato = (f: Formato) => FORMATOS.find((x) => x.id === f)!.label
  const trocar = (f: Formato) => {
    pararFala()
    setTocando(false)
    setFormato(f)
  }

  return (
    <div className="pagina">
      <TopBar><CabecalhoApp /></TopBar>
      <main id="conteudo" className="largo">
        <Link to="/painel" className="voltar">← Minhas disciplinas</Link>
        <section className="cartao">
          <p className="sobretitulo">{d.modulo}</p>
          <h1>{d.nome}</h1>
          <p className="muted">{d.aula} • {d.professor}</p>
          <p>
            Transmutação para o seu perfil: <strong>{modoAdaptado(perfil)}</strong>. Foco disponível: {focoLabel(perfil)}.
          </p>
        </section>

        {sugestao && (
          <section className="cartao sugestao" role="status">
            <p>
              ⚡ <strong>Ajustar o formato:</strong> prefere {sugerido === 'audio' ? 'ouvir este conteúdo agora' : 'aplicar em um caso prático agora'}?
              Você também pode seguir com o formato atual.
            </p>
            <div className="grupo-botoes">
              <button type="button" className="btn btn-primario" onClick={() => { trocar(sugerido); setSugestao(false) }}>Sim, adaptar agora</button>
              <button type="button" className="btn btn-ghost" onClick={() => setSugestao(false)}>Manter como está</button>
            </div>
          </section>
        )}

        <div className="abas" role="tablist" aria-label="Formatos da aula">
          {FORMATOS.map((f) => (
            <button key={f.id} type="button" role="tab" aria-selected={formato === f.id} className={`aba ${formato === f.id ? 'ativo' : ''}`} onClick={() => trocar(f.id)}>
              <span aria-hidden="true">{f.icon}</span> {f.label}
            </button>
          ))}
        </div>

        <section className="cartao formato" role="tabpanel" aria-label={nomeFormato(formato)}>
          {formato === 'resumo' && (
            <>
              <ol className="etapas">
                {d.resumo.map((r, i) => (
                  <li key={r.titulo}>
                    <span className="num" aria-hidden="true">{i + 1}</span>
                    <div><h3>{r.titulo}</h3><p>{r.texto}</p></div>
                  </li>
                ))}
              </ol>
              <p className="muted">Leitura estimada: 3 min • ideal para um bloco curto de foco</p>
            </>
          )}
          {formato === 'audio' && (
            <>
              <h3>🎧 Áudio guiado</h3>
              <p className="muted">Narração em português</p>
              <p>{d.audio}</p>
              <div className="grupo-botoes">
                <button type="button" className="btn btn-primario" onClick={() => { if (falar(d.audio, () => setTocando(false))) setTocando(true) }} disabled={tocando}>▶ Ouvir a aula</button>
                <button type="button" className="btn btn-ghost" onClick={() => { pararFala(); setTocando(false) }}>⏹ Parar</button>
              </div>
            </>
          )}
          {formato === 'mapa' && (
            <>
              <h3>🗺️ Mapa visual & conceitos-chave</h3>
              <div className="mapa">
                {d.mapa.map((m, i) => (
                  <div key={m.titulo} className="mapa-linha">
                    <div className="no"><strong>{m.titulo}</strong><span>{m.texto}</span></div>
                    {i < d.mapa.length - 1 && <span className="seta" aria-hidden="true">→</span>}
                  </div>
                ))}
              </div>
              <div className="chips">{d.mapaConceitos.map((c) => <span key={c} className="chip neutro">{c}</span>)}</div>
            </>
          )}
          {formato === 'pratica' && (
            <>
              <p className="sobretitulo">Estudo de caso</p>
              <p className="caso">{d.caso.contexto}</p>
              <div className="opcoes">
                {d.caso.opcoes.map((o, i) => (
                  <button
                    key={o.texto}
                    type="button"
                    className={`opcao ${escolha === i ? (o.certa ? 'certa' : 'errada') : ''}`}
                    onClick={() => setEscolha(i)}
                    aria-pressed={escolha === i}
                  >
                    {o.texto}
                  </button>
                ))}
              </div>
              {escolha !== null && (
                <p className={`feedback ${d.caso.opcoes[escolha].certa ? 'ok' : 'nok'}`} role="status">
                  {d.caso.opcoes[escolha].certa ? '✅ ' : '💡 '}
                  {d.caso.opcoes[escolha].feedback}
                </p>
              )}
            </>
          )}
          {formato === 'original' && (
            <>
              <h3>📄 Material original da universidade</h3>
              <p>{d.original}</p>
              <p className="aviso">No produto final, aqui aparece o arquivo oficial da disciplina, sem alterações.</p>
            </>
          )}
        </section>
      </main>
      <Rodape />
    </div>
  )
}
