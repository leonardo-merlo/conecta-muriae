'use client'

import { useState, useMemo } from 'react'
import { SECRETARIAS, DEMANDAS } from '@/lib/data'
import type { Secretaria } from '@/types'

type DemStatus = 'Todos' | 'Aberta' | 'Em andamento' | 'Resolvida'
type DemPrio = 'Todas' | 'Alta' | 'Média' | 'Baixa'

const STATUS_COLORS: Record<string, { bg: string; color: string }> = {
  'Aberta': { bg: 'var(--amber-b)', color: 'var(--amber-t)' },
  'Em andamento': { bg: 'var(--blue-b)', color: 'var(--blue-t)' },
  'Resolvida': { bg: 'var(--green-b)', color: 'var(--green-t)' },
}

const PRIO_COLORS: Record<string, { bg: string; color: string }> = {
  'Alta': { bg: 'var(--red-b)', color: 'var(--red-t)' },
  'Média': { bg: 'var(--amber-b)', color: 'var(--amber-t)' },
  'Baixa': { bg: 'var(--gray-b)', color: 'var(--gray-t)' },
}

export default function Secretarias() {
  const [sel, setSel] = useState<Secretaria | null>(null)
  const [fStatus, setFStatus] = useState<DemStatus>('Todos')
  const [fPrio, setFPrio] = useState<DemPrio>('Todas')

  const demandasFiltradas = useMemo(() => {
    if (!sel) return []
    return (DEMANDAS[sel.key] ?? []).filter(d => {
      if (fStatus !== 'Todos' && d.status !== fStatus) return false
      if (fPrio !== 'Todas' && d.prio !== fPrio) return false
      return true
    })
  }, [sel, fStatus, fPrio])

  if (sel) {
    return (
      <section style={{ flex: 1, overflow: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 16 }} className="animate-pop">
        <div>
          <button onClick={() => setSel(null)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text3)', fontSize: 13, fontWeight: 600, padding: 0, marginBottom: 10 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m15 18-6-6 6-6"/></svg>
            Voltar para secretarias
          </button>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>{sel.nome}</h1>
              <span style={{ fontSize: 13, color: 'var(--text3)' }}>{DEMANDAS[sel.key]?.length ?? 0} demandas registradas via Conecta Muriaé</span>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <select value={fStatus} onChange={e => setFStatus(e.target.value as DemStatus)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px', fontSize: 13, color: 'var(--text2)', cursor: 'pointer' }}>
                <option value="Todos">Status: todos</option>
                <option value="Aberta">Aberta</option>
                <option value="Em andamento">Em andamento</option>
                <option value="Resolvida">Resolvida</option>
              </select>
              <select value={fPrio} onChange={e => setFPrio(e.target.value as DemPrio)} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 10px', fontSize: 13, color: 'var(--text2)', cursor: 'pointer' }}>
                <option value="Todas">Prioridade: todas</option>
                <option value="Alta">Alta</option>
                <option value="Média">Média</option>
                <option value="Baixa">Baixa</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--surface2)' }}>
                {['ID', 'Munícipe', 'Descrição', 'Abertura', 'Status', 'Prioridade'].map(h => (
                  <th key={h} style={{ textAlign: 'left', fontSize: 11.5, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '10px 16px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {demandasFiltradas.map(d => {
                const sc = STATUS_COLORS[d.status]
                const pc = PRIO_COLORS[d.prio]
                return (
                  <tr key={d.id}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--surface2)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
                  >
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13, fontWeight: 600, color: 'var(--primary)' }}>{d.id}</td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, fontWeight: 500 }}>{d.municipe}</td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13.5, color: 'var(--text2)' }}>{d.desc}</td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)', fontSize: 13, color: 'var(--text3)' }}>{d.data}</td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)' }}>
                      <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: sc?.bg, color: sc?.color }}>{d.status}</span>
                    </td>
                    <td style={{ padding: '11px 16px', borderTop: '1px solid var(--border)' }}>
                      <span style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: pc?.bg, color: pc?.color }}>{d.prio}</span>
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
    <section style={{ flex: 1, overflow: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>Secretarias</h1>
        <span style={{ fontSize: 13, color: 'var(--text3)' }}>Demandas dos munícipes organizadas por secretaria municipal</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {[
          { label: 'Demandas abertas', value: '132', sub: '+12 esta semana', subColor: 'var(--red-t)' },
          { label: 'Resolvidas no mês', value: '302', sub: '+18% vs. maio', subColor: 'var(--green-t)' },
          { label: 'Tempo médio de resposta', value: '4h 32min', sub: '−40min vs. maio', subColor: 'var(--green-t)' },
          { label: 'Demandas críticas', value: '17', sub: 'prioridade alta em aberto', subColor: 'var(--text3)', valueColor: 'var(--red-t)' },
        ].map(card => (
          <div key={card.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text3)' }}>{card.label}</span>
            <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', color: card.valueColor }}>{card.value}</span>
            <span style={{ fontSize: 12, color: card.subColor, fontWeight: 600 }}>{card.sub}</span>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {SECRETARIAS.map(s => {
          const corBg = s.cor + '20'
          return (
            <div key={s.key} onClick={() => { setSel(s); setFStatus('Todos'); setFPrio('Todas') }} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '15px 18px', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--surface2)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
            >
              <div style={{ width: 38, height: 38, borderRadius: 10, background: corBg, color: s.cor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12.5, fontWeight: 700, flexShrink: 0 }}>{s.sigla}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 260, flexShrink: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{s.nome}</span>
                <span style={{ fontSize: 12, color: 'var(--text3)' }}>{s.abertas} abertas · {s.resolvidas} resolvidas no mês</span>
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1, height: 7, borderRadius: 999, background: 'var(--gray-b)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 999, background: s.cor, width: `${s.pct}%` }} />
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, width: 42, textAlign: 'right', color: 'var(--text2)' }}>{s.pct}%</span>
              </div>
              <svg style={{ color: 'var(--text3)', flexShrink: 0 }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 18 6-6-6-6"/></svg>
            </div>
          )
        })}
      </div>
    </section>
  )
}
