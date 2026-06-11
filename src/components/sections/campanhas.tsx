'use client'

import { useState } from 'react'
import type { Campanha } from '@/types'
import { CAMPANHAS, TEMPLATES } from '@/lib/data'

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  'Concluída': { bg: 'var(--green-b)', color: 'var(--green-t)' },
  'Agendada': { bg: 'var(--blue-b)', color: 'var(--blue-t)' },
  'Rascunho': { bg: 'var(--gray-b)', color: 'var(--gray-t)' },
  'Enviando': { bg: 'var(--amber-b)', color: 'var(--amber-t)' },
}

const BAIRROS = ['Todos os bairros', 'Centro', 'Laranjal', 'Bom Pastor', 'Aeroporto', 'Barra', 'Porto', 'Dornelas', 'São Joaquim', 'Padre Tiago', 'Santa Terezinha']
const FAIXAS = ['Todas as faixas', '18–29 anos', '30–44 anos', '45–59 anos', '60+ anos']

const STEP_LABELS = ['Tipo de envio', 'Modelo', 'Público', 'Revisar']

function calcEstimativa(bairro: string, faixa: string, status: string): number {
  let base = 8432
  if (bairro !== 'Todos os bairros') base = Math.round(base / 10)
  if (faixa !== 'Todas as faixas') base = Math.round(base * 0.25)
  if (status === 'Somente ativos') base = Math.round(base * 0.8)
  if (status === 'Somente inativos') base = Math.round(base * 0.2)
  return base
}

export default function Campanhas() {
  const [campanhas, setCampanhas] = useState<Campanha[]>(CAMPANHAS)
  const [showWiz, setShowWiz] = useState(false)
  const [step, setStep] = useState(1)
  const [sucesso, setSucesso] = useState(false)
  const [tipoEnvio, setTipoEnvio] = useState<'imediato' | 'agendado'>('imediato')
  const [wizNome, setWizNome] = useState('')
  const [wizRemetente, setWizRemetente] = useState('+55 32 3696-3300 — Oficial Prefeitura')
  const [tplSel, setTplSel] = useState(0)
  const [pubBairro, setPubBairro] = useState('Todos os bairros')
  const [pubFaixa, setPubFaixa] = useState('Todas as faixas')
  const [pubStatus, setPubStatus] = useState('Todos')

  const estimativa = calcEstimativa(pubBairro, pubFaixa, pubStatus)
  const estimativaPct = Math.round((estimativa / 8432) * 100)
  const template = TEMPLATES[tplSel]

  const disparar = () => {
    const nova: Campanha = {
      id: Date.now(), nome: wizNome || 'Nova campanha', modelo: template.id,
      data: tipoEnvio === 'imediato' ? new Date().toLocaleDateString('pt-BR') : 'Agendado',
      disparos: tipoEnvio === 'imediato' ? estimativa.toLocaleString('pt-BR') : '—',
      taxa: tipoEnvio === 'imediato' ? '—' : '—',
      status: tipoEnvio === 'imediato' ? 'Enviando' : 'Agendada',
    }
    setCampanhas(prev => [nova, ...prev])
    setSucesso(true)
  }

  const resetWiz = () => {
    setShowWiz(false); setStep(1); setSucesso(false)
    setWizNome(''); setTipoEnvio('imediato'); setTplSel(0)
    setPubBairro('Todos os bairros'); setPubFaixa('Todas as faixas'); setPubStatus('Todos')
  }

  if (!showWiz) {
    return (
      <section style={{ flex: 1, overflow: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>Campanhas</h1>
            <span style={{ fontSize: 13, color: 'var(--text3)' }}>Comunicação segmentada via WhatsApp oficial da Prefeitura</span>
          </div>
          <button onClick={() => setShowWiz(true)} style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'var(--primary)', border: 'none', color: '#fff', borderRadius: 8, padding: '9px 14px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
            Nova campanha
          </button>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['Campanha', 'Canal', 'Modelo', 'Envio', 'Disparos', 'Abertura', 'Status'].map((h, i) => (
                  <th key={h} style={{ textAlign: i >= 4 && i <= 5 ? 'right' : 'left', fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '10px 16px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campanhas.map(c => {
                const sc = STATUS_COLORS[c.status]
                return (
                  <tr key={c.id}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--surface2)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, fontWeight: 600 }}>{c.nome}</td>
                    <td style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text2)' }}>
                        <span style={{ width: 8, height: 8, borderRadius: 999, background: '#25d366' }} />WhatsApp
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
                      <span style={{ fontSize: 12.5, color: 'var(--text2)', background: 'var(--gray-b)', borderRadius: 6, padding: '2px 8px', fontFamily: 'ui-monospace, monospace' }}>{c.modelo}</span>
                    </td>
                    <td style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: 13, color: 'var(--text3)' }}>{c.data}</td>
                    <td style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, textAlign: 'right', fontWeight: 500 }}>{c.disparos}</td>
                    <td style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, textAlign: 'right', fontWeight: 500 }}>{c.taxa}</td>
                    <td style={{ padding: '12px 16px', borderTop: '1px solid var(--border)' }}>
                      <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: sc?.bg, color: sc?.color }}>{c.status}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    )
  }

  return (
    <section style={{ flex: 1, overflow: 'auto', padding: '24px 28px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 980, margin: '0 auto' }} className="animate-pop">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>Nova campanha</h1>
            <span style={{ fontSize: 13, color: 'var(--text3)' }}>Envio segmentado via WhatsApp Business API</span>
          </div>
          <button onClick={resetWiz} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', fontSize: 13, fontWeight: 600 }}>Cancelar</button>
        </div>

        {!sucesso && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {STEP_LABELS.map((label, i) => {
              const n = i + 1
              const done = step > n
              const active = step === n
              return (
                <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, flex: n < STEP_LABELS.length ? 1 : undefined }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <span style={{ width: 26, height: 26, borderRadius: 999, background: done || active ? 'var(--primary)' : 'var(--gray-b)', color: done || active ? '#fff' : 'var(--text3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, fontWeight: 700 }}>
                      {done ? '✓' : n}
                    </span>
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: active ? 'var(--text)' : 'var(--text3)', whiteSpace: 'nowrap' }}>{label}</span>
                  </div>
                  {n < STEP_LABELS.length && <div style={{ flex: 1, height: 2, borderRadius: 2, background: done ? 'var(--primary)' : 'var(--gray-b)', minWidth: 24 }} />}
                </div>
              )
            })}
          </div>
        )}

        {sucesso ? (
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '48px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }} className="animate-pop">
            <div style={{ width: 56, height: 56, borderRadius: 999, background: 'var(--green-b)', color: 'var(--green-t)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <span style={{ fontSize: 18, fontWeight: 700 }}>{tipoEnvio === 'imediato' ? 'Campanha disparada!' : 'Campanha agendada!'}</span>
            <span style={{ fontSize: 13.5, color: 'var(--text3)', maxWidth: 420, lineHeight: 1.55 }}>
              {tipoEnvio === 'imediato'
                ? `${estimativa.toLocaleString('pt-BR')} mensagens estão sendo enviadas via WhatsApp Business API.`
                : 'Sua campanha foi agendada e será disparada automaticamente na data e horário configurados.'}
            </span>
            <button onClick={resetWiz} style={{ marginTop: 8, background: 'var(--primary)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 18px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>Voltar para campanhas</button>
          </div>
        ) : (
          <>
            {step === 1 && (
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>Tipo de envio</span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {(['imediato', 'agendado'] as const).map(tipo => (
                    <div key={tipo} onClick={() => setTipoEnvio(tipo)} style={{ border: `1px solid ${tipoEnvio === tipo ? 'var(--primary)' : 'var(--border)'}`, background: tipoEnvio === tipo ? 'var(--primary-soft)' : 'var(--surface)', borderRadius: 12, padding: 16, cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      {tipo === 'imediato'
                        ? <svg style={{ color: 'var(--primary)', flexShrink: 0, marginTop: 2 }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                        : <svg style={{ color: 'var(--primary)', flexShrink: 0, marginTop: 2 }} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                      }
                      <div>
                        <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 3 }}>{tipo === 'imediato' ? 'Envio imediato' : 'Agendado'}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--text3)', lineHeight: 1.45 }}>{tipo === 'imediato' ? 'A campanha é disparada assim que for revisada e confirmada.' : 'Escolha data e horário para o disparo automático.'}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <label style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Nome da campanha</label>
                    <input value={wizNome} onChange={e => setWizNome(e.target.value)} placeholder="Ex.: Mutirão de Castração — Julho" style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 12px', fontSize: 13.5, color: 'var(--text)', outline: 'none' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    <label style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Número remetente</label>
                    <select value={wizRemetente} onChange={e => setWizRemetente(e.target.value)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 10px', fontSize: 13.5, color: 'var(--text)', cursor: 'pointer' }}>
                      <option>+55 32 3696-3300 — Oficial Prefeitura</option>
                      <option>+55 32 98472-1100 — Secretaria de Saúde</option>
                      <option>+55 32 98430-2255 — Secretaria de Fazenda</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 14, alignItems: 'start' }}>
                <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Modelo de mensagem</span>
                  {TEMPLATES.map((t, i) => (
                    <div key={t.id} onClick={() => setTplSel(i)} style={{ border: `1px solid ${tplSel === i ? 'var(--primary)' : 'var(--border)'}`, background: tplSel === i ? 'var(--primary-soft)' : 'var(--surface)', borderRadius: 10, padding: '12px 14px', cursor: 'pointer', display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                      <span style={{ width: 16, height: 16, borderRadius: 999, border: `2px solid ${tplSel === i ? 'var(--primary)' : 'var(--border2)'}`, background: tplSel === i ? 'var(--primary)' : 'transparent', boxShadow: tplSel === i ? 'inset 0 0 0 2.5px var(--surface)' : 'none', flexShrink: 0, marginTop: 2 }} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                          <span style={{ fontSize: 13, fontWeight: 700, fontFamily: 'ui-monospace, monospace' }}>{t.id}</span>
                          <span style={{ fontSize: 11, fontWeight: 600, background: 'var(--gray-b)', color: 'var(--gray-t)', borderRadius: 999, padding: '1px 8px' }}>{t.categoria}</span>
                        </div>
                        <span style={{ fontSize: 12.5, color: 'var(--text3)' }}>{t.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text3)' }}>Preview ao vivo</span>
                  <div style={{ background: 'var(--wa-bg)', borderRadius: 12, padding: '16px 14px' }}>
                    <div style={{ background: 'var(--wa-in)', color: 'var(--wa-text)', borderRadius: 10, padding: '9px 11px', boxShadow: '0 1px 1px rgba(0,0,0,0.07)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--primary)' }}>Prefeitura de Muriaé</span>
                      <span style={{ fontSize: 13, lineHeight: 1.5, whiteSpace: 'pre-line' }}>{template.texto}</span>
                      <span style={{ fontSize: 10.5, color: 'var(--wa-meta)', textAlign: 'right' }}>10:30</span>
                    </div>
                  </div>
                  <div>
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', display: 'block', marginBottom: 4 }}>Variáveis personalizadas</span>
                    <span style={{ fontSize: 12, color: 'var(--text2)', fontFamily: 'ui-monospace, monospace', lineHeight: 1.6 }}>{template.vars}</span>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 14, alignItems: 'start' }}>
                <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 22, display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>Público-alvo</span>
                  {[
                    { label: 'Bairro', value: pubBairro, onChange: setPubBairro, options: BAIRROS },
                    { label: 'Faixa etária', value: pubFaixa, onChange: setPubFaixa, options: FAIXAS },
                    { label: 'Status do contato', value: pubStatus, onChange: setPubStatus, options: ['Todos', 'Somente ativos', 'Somente inativos'] },
                  ].map(f => (
                    <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                      <label style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{f.label}</label>
                      <select value={f.value} onChange={e => f.onChange(e.target.value)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '9px 10px', fontSize: 13.5, color: 'var(--text)', cursor: 'pointer' }}>
                        {f.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
                <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text3)' }}>Estimativa de destinatários</span>
                  <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--primary)' }}>{estimativa.toLocaleString('pt-BR')}</span>
                  <span style={{ fontSize: 12.5, color: 'var(--text3)', lineHeight: 1.5 }}>contatos com WhatsApp válido e aceite ativo (LGPD) que correspondem aos filtros selecionados.</span>
                  <div style={{ height: 7, borderRadius: 999, background: 'var(--gray-b)', overflow: 'hidden', marginTop: 6 }}>
                    <div style={{ height: '100%', borderRadius: 999, background: 'var(--primary)', width: `${estimativaPct}%`, transition: 'width 0.3s ease' }} />
                  </div>
                  <span style={{ fontSize: 11.5, color: 'var(--text3)' }}>{estimativaPct}% da base total de 8.432 contatos</span>
                </div>
              </div>
            )}

            {step === 4 && (
              <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>Revisar e disparar</span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px' }}>
                  {[
                    { label: 'Campanha', value: wizNome || '(sem nome)' },
                    { label: 'Tipo de envio', value: tipoEnvio === 'imediato' ? 'Envio imediato' : 'Agendado' },
                    { label: 'Remetente', value: wizRemetente.split(' — ')[0] },
                    { label: 'Modelo', value: template.id },
                    { label: 'Público-alvo', value: [pubBairro !== 'Todos os bairros' ? pubBairro : 'Todos os bairros', pubFaixa !== 'Todas as faixas' ? pubFaixa : null, pubStatus !== 'Todos' ? pubStatus : null].filter(Boolean).join(', ') },
                    { label: 'Destinatários estimados', value: estimativa.toLocaleString('pt-BR'), highlight: true },
                  ].map(f => (
                    <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderBottom: '1px solid var(--border)', paddingBottom: 10 }}>
                      <span style={{ fontSize: 13, color: 'var(--text3)' }}>{f.label}</span>
                      <span style={{ fontSize: 13, fontWeight: f.highlight ? 700 : 600, textAlign: 'right', color: f.highlight ? 'var(--primary)' : 'var(--text)', fontFamily: f.label === 'Modelo' ? 'ui-monospace, monospace' : undefined }}>{f.value}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--blue-b)', color: 'var(--blue-t)', borderRadius: 9, padding: '10px 13px', fontSize: 12.5, fontWeight: 500 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                  O disparo respeita a janela de utilidade do WhatsApp Business e o horário permitido (8h–20h).
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {step > 1
                ? <button onClick={() => setStep(p => p - 1)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)', borderRadius: 8, padding: '9px 14px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m15 18-6-6 6-6"/></svg>Voltar
                  </button>
                : <span />
              }
              <button
                onClick={() => step < 4 ? setStep(p => p + 1) : disparar()}
                style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--primary)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 18px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}
              >
                {step === 4 ? 'Disparar campanha' : 'Continuar'}
                {step < 4 && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 18 6-6-6-6"/></svg>}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
