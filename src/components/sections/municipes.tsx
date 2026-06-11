'use client'

import { useState, useMemo } from 'react'
import type { Municipe } from '@/types'
import { MUNICIPES, getAvatarColor, getInitials } from '@/lib/data'

const BAIRROS = ['Todos', 'Centro', 'Laranjal', 'Bom Pastor', 'Aeroporto', 'Barra', 'Porto', 'Dornelas', 'São Joaquim', 'Padre Tiago', 'Santa Terezinha']

interface Props {
  onOpenConversa?: (municipId: number) => void
}

export default function Municipes({ onOpenConversa }: Props) {
  const [busca, setBusca] = useState('')
  const [bairro, setBairro] = useState('Todos')
  const [status, setStatus] = useState('Todos')
  const [sel, setSel] = useState<Municipe | null>(null)

  const filtered = useMemo(() => MUNICIPES.filter(m => {
    if (busca && !m.nome.toLowerCase().includes(busca.toLowerCase()) && !m.telefone.includes(busca)) return false
    if (bairro !== 'Todos' && m.bairro !== bairro) return false
    if (status !== 'Todos' && m.status !== status) return false
    return true
  }), [busca, bairro, status])

  return (
    <section style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, padding: '24px 28px', gap: 16, overflow: 'auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>Munícipes</h1>
            <span style={{ fontSize: 13, color: 'var(--text3)' }}>{MUNICIPES.length} contatos cadastrados na base oficial</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text2)', borderRadius: 8, padding: '9px 13px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface2)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--surface)')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Exportar contatos
            </button>
            <button
              style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'var(--primary)', border: 'none', color: '#fff', borderRadius: 8, padding: '9px 14px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--primary-dark)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--primary)')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
              Adicionar contato
            </button>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: 320 }}>
            <svg style={{ position: 'absolute', left: 11, top: 10, color: 'var(--text3)' }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input
              value={busca}
              onChange={e => setBusca(e.target.value)}
              placeholder="Buscar por nome ou telefone…"
              style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px 8px 33px', fontSize: 13.5, color: 'var(--text)', outline: 'none' }}
            />
          </div>
          <select value={bairro} onChange={e => setBairro(e.target.value)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px', fontSize: 13.5, color: 'var(--text2)', cursor: 'pointer' }}>
            {BAIRROS.map(b => <option key={b} value={b}>{b === 'Todos' ? 'Filtrar por bairro' : b}</option>)}
          </select>
          <select value={status} onChange={e => setStatus(e.target.value)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px', fontSize: 13.5, color: 'var(--text2)', cursor: 'pointer' }}>
            <option value="Todos">Status do contato</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
          <span style={{ fontSize: 12.5, color: 'var(--text3)', marginLeft: 'auto' }}>{filtered.length} resultados</span>
        </div>

        {/* Table */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['Nome', 'Telefone', 'Bairro', 'Status', 'Responsável', 'Organização'].map(h => (
                  <th key={h} style={{ textAlign: 'left', fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '10px 16px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => {
                const isAtivo = m.status === 'Ativo'
                return (
                  <tr
                    key={m.id}
                    onClick={() => setSel(prev => prev?.id === m.id ? null : m)}
                    style={{ cursor: 'pointer', background: sel?.id === m.id ? 'var(--surface2)' : 'transparent' }}
                    onMouseEnter={e => { if (sel?.id !== m.id) (e.currentTarget as HTMLElement).style.background = 'var(--surface2)' }}
                    onMouseLeave={e => { if (sel?.id !== m.id) (e.currentTarget as HTMLElement).style.background = 'transparent' }}
                  >
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 30, height: 30, borderRadius: 999, background: getAvatarColor(m.nome), color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                          {getInitials(m.nome)}
                        </div>
                        <span style={{ fontWeight: 600, fontSize: 13.5 }}>{m.nome}</span>
                      </div>
                    </td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, color: 'var(--text2)' }}>{m.telefone}</td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, color: 'var(--text2)' }}>{m.bairro}</td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)' }}>
                      <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: isAtivo ? 'var(--green-b)' : 'var(--gray-b)', color: isAtivo ? 'var(--green-t)' : 'var(--gray-t)' }}>
                        {m.status}
                      </span>
                    </td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, color: 'var(--text2)' }}>{m.responsavel}</td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, color: 'var(--text3)' }}>{m.org}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side panel */}
      {sel && (
        <div className="animate-pop" style={{ width: 340, flexShrink: 0, background: 'var(--surface)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text3)' }}>Detalhes do munícipe</span>
            <button onClick={() => setSel(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', padding: 4, borderRadius: 6, display: 'flex' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
          <div style={{ padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 999, background: getAvatarColor(sel.nome), color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700 }}>
                {getInitials(sel.nome)}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ fontSize: 15.5, fontWeight: 700 }}>{sel.nome}</span>
                <span style={{ display: 'inline-block', padding: '1px 9px', borderRadius: 999, fontSize: 11.5, fontWeight: 600, background: sel.status === 'Ativo' ? 'var(--green-b)' : 'var(--gray-b)', color: sel.status === 'Ativo' ? 'var(--green-t)' : 'var(--gray-t)', width: 'fit-content' }}>
                  {sel.status}
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 14px' }}>
              {[
                { label: 'CPF', value: sel.cpf },
                { label: 'Nascimento', value: sel.nascimento },
                { label: 'E-mail', value: sel.email, full: true },
                { label: 'Telefone', value: sel.telefone },
                { label: 'Bairro', value: sel.bairro },
                { label: 'Responsável', value: sel.responsavel },
                { label: 'Organização', value: sel.org },
              ].map(f => (
                <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 2, gridColumn: f.full ? '1 / -1' : undefined }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{f.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{f.value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text3)' }}>Histórico de interações</span>
              {sel.historico.map((h, i) => (
                <div key={i} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 3 }}>
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--primary)' }}>{h.canal}</span>
                    <span style={{ fontSize: 11.5, color: 'var(--text3)' }}>{h.data}</span>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--text2)' }}>{h.resumo}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onOpenConversa?.(sel.id)}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'var(--primary)', border: 'none', color: '#fff', borderRadius: 8, padding: '10px 14px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--primary-dark)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--primary)')}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
              Iniciar conversa no WhatsApp
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
