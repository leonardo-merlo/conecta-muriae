'use client'

import { useState, useRef, useEffect } from 'react'
import type { Conversa } from '@/types'
import { CONVERSAS, MUNICIPES, getAvatarColor, getInitials } from '@/lib/data'

type ConvTab = 'abertas' | 'encerradas' | 'nova'
type MsgTab = 'mensagem' | 'notas' | 'ia'

const NOVA_MUNICIPES = MUNICIPES.map(m => m.nome)
const TEMPLATES_NOVA = ['promo_iptu', 'aviso_consulta_saude', 'lembrete_vacina', 'abertura_escola']
const TEMPLATE_PREVIEW: Record<string, string> = {
  promo_iptu: 'Olá, {{nome}}! O IPTU 2026 pago à vista até 30/06 tem 10% de desconto. Emita em muriae.mg.gov.br/iptu.',
  aviso_consulta_saude: 'Olá, {{nome}}! Lembrete de consulta agendada na {{unidade}} em {{data}} às {{hora}}.',
  lembrete_vacina: 'Olá, {{nome}}! Vacinação antirrábica gratuita em {{data}} no bairro {{bairro}}.',
  abertura_escola: 'Olá, {{nome}}! Matrículas 2027 abertas até {{prazo}}. Compareça com RG, CPF e comprovante.',
}

const IA_SUGESTOES: Record<number, string[]> = {
  1: ['Posso simular o REFIS 2024 + IPTU 2026 agora', 'Prazo REFIS encerra em 30/06'],
  2: ['Prazo de reparo é 5 dias úteis (protocolo OBR-1042)', 'Encaminhar para equipe de Obras urgente'],
  4: ['Risco elétrico: acionar Energisa em paralelo', 'Prioridade alta — prazo 48h'],
}

interface Props {
  initialConvId?: number | null
}

export default function Conversas({ initialConvId }: Props) {
  const [convTab, setConvTab] = useState<ConvTab>('abertas')
  const [convSel, setConvSel] = useState<Conversa | null>(
    initialConvId ? (CONVERSAS.find(c => c.mun === initialConvId) ?? CONVERSAS[0]) : CONVERSAS[0]
  )
  const [msgTab, setMsgTab] = useState<MsgTab>('mensagem')
  const [draft, setDraft] = useState('')
  const [msgs, setMsgs] = useState<Record<number, typeof CONVERSAS[0]['msgs']>>(
    Object.fromEntries(CONVERSAS.map(c => [c.id, c.msgs]))
  )
  const [toast, setToast] = useState('')
  const [filtrExcedidas, setFiltrExcedidas] = useState(false)
  const [novaMunicipe, setNovaMunicipe] = useState(NOVA_MUNICIPES[0])
  const [novaModelo, setNovaModelo] = useState(TEMPLATES_NOVA[0])
  const [conversas, setConversas] = useState(CONVERSAS)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [convSel, msgs])

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const listaFiltrada = conversas.filter(c => {
    if (convTab === 'nova') return false
    const statusOk = convTab === 'abertas' ? c.status === 'aberta' : c.status === 'encerrada'
    return statusOk && (!filtrExcedidas || c.excedida)
  })

  const abertas = conversas.filter(c => c.status === 'aberta')
  const excedidasCount = abertas.filter(c => c.excedida).length
  const unreadTotal = abertas.reduce((sum, c) => sum + c.unread, 0)
  const currentMsgs = convSel ? (msgs[convSel.id] ?? []) : []
  const municipe = convSel ? MUNICIPES.find(m => m.id === convSel.mun) : null

  const enviarMsg = () => {
    if (!draft.trim() || !convSel) return
    const newMsg = { from: 'humano' as const, text: draft, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), read: true }
    setMsgs(prev => ({ ...prev, [convSel.id]: [...(prev[convSel.id] ?? []), newMsg] }))
    setDraft('')
    showToast('Mensagem enviada')
  }

  const encerrar = () => {
    if (!convSel) return
    setConversas(prev => prev.map(c => c.id === convSel.id ? { ...c, status: 'encerrada' } : c))
    setMsgs(prev => ({ ...prev, [convSel.id]: [...(prev[convSel.id] ?? []), { from: 'sys' as const, text: 'Conversa encerrada por Ana Paula Ferreira' }] }))
    showToast('Conversa encerrada')
    setConvTab('abertas')
    setConvSel(null)
  }

  const escalonar = () => {
    if (!convSel) return
    setConversas(prev => prev.map(c => c.id === convSel.id ? { ...c, modo: 'humano' } : c))
    setMsgs(prev => ({ ...prev, [convSel.id]: [...(prev[convSel.id] ?? []), { from: 'sys' as const, text: 'Conversa transferida para Ana Paula Ferreira' }] }))
    showToast('Conversa transferida')
  }

  const iniciarConversa = () => {
    const mun = MUNICIPES.find(m => m.nome === novaMunicipe)!
    const newConv: Conversa = {
      id: Date.now(), mun: mun.id, assunto: novaModelo, hora: 'Agora', unread: 0, excedida: false,
      status: 'aberta', modo: 'ia', atendente: '—', protocolo: '—', secretaria: '—', tags: [], msgs: [
        { from: 'ia', text: TEMPLATE_PREVIEW[novaModelo].replace('{{nome}}', mun.nome.split(' ')[0]), time: 'Agora', read: true, camp: true }
      ]
    }
    setConversas(prev => [newConv, ...prev])
    setMsgs(prev => ({ ...prev, [newConv.id]: newConv.msgs }))
    setConvSel(newConv)
    setConvTab('abertas')
    showToast('Conversa iniciada')
  }

  const renderModo = (modo: string) => {
    if (modo === 'ia') return { bg: 'var(--blue-b)', color: 'var(--blue-t)', label: 'Atendimento IA' }
    return { bg: 'var(--green-b)', color: 'var(--green-t)', label: 'Atendimento humano' }
  }

  return (
    <section style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      {/* Col 1: list */}
      <div style={{ width: 312, flexShrink: 0, background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
        <div style={{ padding: '16px 16px 0 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>Conversas</h1>
          <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border)' }}>
            {([['abertas', 'Abertas'], ['encerradas', 'Encerradas'], ['nova', 'Nova conversa']] as [ConvTab, string][]).map(([key, label]) => (
              <button key={key} onClick={() => setConvTab(key)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, padding: '8px 10px', color: convTab === key ? 'var(--primary)' : 'var(--text3)', borderBottom: `2px solid ${convTab === key ? 'var(--primary)' : 'transparent'}`, marginBottom: -1 }}>{label}</button>
            ))}
          </div>
        </div>

        {convTab === 'abertas' && excedidasCount > 0 && (
          <div onClick={() => setFiltrExcedidas(p => !p)} style={{ margin: '10px 12px 0 12px', display: 'flex', alignItems: 'center', gap: 8, background: 'var(--amber-b)', color: 'var(--amber-t)', border: `1px solid ${filtrExcedidas ? 'var(--amber-t)' : 'transparent'}`, borderRadius: 9, padding: '9px 11px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
            <span style={{ flex: 1 }}>{filtrExcedidas ? `${excedidasCount} com tempo excedido (clique para ver todas)` : `${excedidasCount} conversas com tempo excedido`}</span>
          </div>
        )}

        {convTab === 'nova' ? (
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontSize: 12.5, color: 'var(--text2)' }}>Inicie um atendimento ativo a partir de um modelo aprovado do WhatsApp.</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Munícipe</label>
              <select value={novaMunicipe} onChange={e => setNovaMunicipe(e.target.value)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px', fontSize: 13, color: 'var(--text)', cursor: 'pointer' }}>
                {NOVA_MUNICIPES.map(n => <option key={n}>{n}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Modelo de mensagem</label>
              <select value={novaModelo} onChange={e => setNovaModelo(e.target.value)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px', fontSize: 13, color: 'var(--text)', cursor: 'pointer' }}>
                {TEMPLATES_NOVA.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px', fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.5 }}>
              {TEMPLATE_PREVIEW[novaModelo]}
            </div>
            <button onClick={iniciarConversa} style={{ background: 'var(--primary)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 14px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
              Iniciar conversa
            </button>
          </div>
        ) : (
          <div style={{ flex: 1, overflow: 'auto', padding: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {listaFiltrada.map(c => {
              const mun = MUNICIPES.find(m => m.id === c.mun)!
              const isActive = convSel?.id === c.id
              return (
                <div key={c.id} onClick={() => setConvSel(c)} style={{ display: 'flex', gap: 10, padding: 10, borderRadius: 10, cursor: 'pointer', background: isActive ? 'var(--primary-soft)' : 'transparent' }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'var(--surface2)' }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 999, background: getAvatarColor(mun.nome), color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, fontWeight: 700, flexShrink: 0 }}>
                    {getInitials(mun.nome)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>{mun.nome}</span>
                      <span style={{ fontSize: 11, color: 'var(--text3)', flexShrink: 0 }}>{c.hora}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 12.5, color: 'var(--text3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>{c.assunto}</span>
                      {c.excedida && <svg style={{ color: 'var(--amber-t)', flexShrink: 0 }} width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
                      {c.unread > 0 && <span style={{ width: 8, height: 8, borderRadius: 999, background: '#ef4444', flexShrink: 0 }} />}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Col 2: conversa ativa */}
      {convSel && convTab !== 'nova' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: 0 }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 36, height: 36, borderRadius: 999, background: getAvatarColor(MUNICIPES.find(m => m.id === convSel.mun)?.nome ?? ''), color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, fontWeight: 700 }}>
              {getInitials(MUNICIPES.find(m => m.id === convSel.mun)?.nome ?? '')}
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{MUNICIPES.find(m => m.id === convSel.mun)?.nome}</div>
              <div style={{ fontSize: 12, color: 'var(--text3)' }}>{MUNICIPES.find(m => m.id === convSel.mun)?.telefone} · {convSel.assunto}</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
              {(() => { const m = renderModo(convSel.modo); return (
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '3px 11px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: m.bg, color: m.color }}>
                  <span style={{ width: 7, height: 7, borderRadius: 999, background: m.color }} />
                  {m.label}
                </span>
              )})()}
            </div>
            {convSel.modo === 'ia' && convSel.status === 'aberta' && (
              <button onClick={escalonar} style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)', borderRadius: 8, padding: '7px 12px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="9" cy="7" r="4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="m16 11 2 2 4-4"/></svg>
                Transferir para atendente
              </button>
            )}
            {convSel.status === 'aberta' && (
              <button onClick={encerrar} style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)', borderRadius: 8, padding: '7px 12px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>
                Encerrar
              </button>
            )}
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflow: 'auto', background: 'var(--wa-bg)', padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {currentMsgs.map((msg, i) => {
              if (msg.from === 'sys') {
                return (
                  <div key={i} style={{ display: 'flex', justifyContent: 'center', padding: '4px 0' }}>
                    <span style={{ background: 'var(--chip)', color: 'var(--text2)', fontSize: 11.5, fontWeight: 600, borderRadius: 999, padding: '4px 13px', textAlign: 'center' }}>{msg.text}</span>
                  </div>
                )
              }
              const isOut = msg.from === 'humano'
              const isIA = msg.from === 'ia'
              return (
                <div key={i} style={{ display: 'flex', justifyContent: isOut ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '62%', background: isOut ? 'var(--wa-out)' : 'var(--wa-in)', color: 'var(--wa-text)', borderRadius: 10, padding: '7px 10px 6px 10px', boxShadow: '0 1px 1px rgba(0,0,0,0.07)', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {isIA && msg.camp && <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--primary)' }}>Prefeitura de Muriaé</span>}
                    {msg.from === 'humano' && <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--primary)' }}>Ana Paula Ferreira</span>}
                    <span style={{ fontSize: 13.5, lineHeight: 1.45, whiteSpace: 'pre-line' }}>{msg.text}</span>
                    {msg.time && <span style={{ fontSize: 10.5, color: 'var(--wa-meta)', textAlign: 'right' }}>{msg.time}</span>}
                  </div>
                </div>
              )
            })}
            <div ref={endRef} />
          </div>

          {/* Composer */}
          {convSel.status === 'aberta' && (
            <div style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '8px 16px 12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {([['mensagem', 'Mensagem'], ['notas', 'Anotações internas'], ['ia', 'Copiloto IA']] as [MsgTab, string][]).map(([key, label]) => (
                  <button key={key} onClick={() => setMsgTab(key)} style={{ background: msgTab === key ? 'var(--primary-soft)' : 'none', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, padding: '5px 11px', borderRadius: 999, color: msgTab === key ? 'var(--primary)' : 'var(--text3)', display: 'flex', alignItems: 'center', gap: 5 }}>
                    {key === 'ia' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>}
                    {label}
                  </button>
                ))}
              </div>
              {msgTab === 'ia' && IA_SUGESTOES[convSel.id] && (
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {IA_SUGESTOES[convSel.id].map((s, i) => (
                    <button key={i} onClick={() => setDraft(s)} style={{ background: 'var(--primary-soft)', color: 'var(--primary)', border: '1px solid transparent', borderRadius: 999, padding: '5px 12px', fontSize: 12, fontWeight: 600, cursor: 'pointer', textAlign: 'left' }}>{s}</button>
                  ))}
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: msgTab === 'notas' ? 'var(--note-b)' : 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 11, padding: '6px 8px 6px 12px' }}>
                <input
                  value={draft}
                  onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); enviarMsg() } }}
                  placeholder={msgTab === 'notas' ? 'Escreva uma anotação interna…' : msgTab === 'ia' ? 'Pergunte ao Copiloto IA…' : 'Digite uma mensagem…'}
                  style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13.5, color: 'var(--text)', padding: '7px 0' }}
                />
                <button onClick={enviarMsg} style={{ background: 'var(--primary)', border: 'none', color: '#fff', borderRadius: 9, width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Col 3: ficha */}
      {convSel && convTab !== 'nova' && municipe && (
        <div style={{ width: 284, flexShrink: 0, background: 'var(--surface)', borderLeft: '1px solid var(--border)', overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 56, height: 56, borderRadius: 999, background: getAvatarColor(municipe.nome), color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700 }}>
              {getInitials(municipe.nome)}
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, textAlign: 'center' }}>{municipe.nome}</span>
            <span style={{ fontSize: 12.5, color: 'var(--text3)' }}>{municipe.telefone}</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
              {convSel.tags.map(t => (
                <span key={t} style={{ background: 'var(--gray-b)', color: 'var(--gray-t)', fontSize: 11.5, fontWeight: 600, borderRadius: 999, padding: '2px 10px' }}>{t}</span>
              ))}
            </div>
          </div>
          <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 13 }}>
            {[
              { label: 'Responsável', value: convSel.atendente },
              { label: 'Organização', value: municipe.org },
              { label: 'Tipo', value: 'Munícipe' },
              { label: 'Data de nascimento', value: municipe.nascimento },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{f.label}</span>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{f.value}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: '4px 18px 20px 18px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text3)' }}>Campos personalizados</span>
            {[
              { label: 'Bairro', value: municipe.bairro },
              { label: 'Protocolo vinculado', value: convSel.protocolo },
              { label: 'Secretaria vinculada', value: convSel.secretaria },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{f.label}</span>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{f.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="animate-pop" style={{ position: 'fixed', right: 20, bottom: 20, background: 'var(--text)', color: 'var(--bg)', fontSize: 13, fontWeight: 600, borderRadius: 10, padding: '11px 16px', boxShadow: '0 8px 24px rgba(0,0,0,0.18)', zIndex: 50 }}>
          {toast}
        </div>
      )}
    </section>
  )
}
