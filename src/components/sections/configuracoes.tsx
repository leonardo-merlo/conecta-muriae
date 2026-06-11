'use client'

import { useState } from 'react'
import { AGENTES, getAvatarColor, getInitials } from '@/lib/data'

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button onClick={onToggle} style={{ width: 40, height: 22, borderRadius: 999, border: 'none', cursor: 'pointer', background: on ? 'var(--primary)' : 'var(--border2)', position: 'relative', flexShrink: 0, transition: 'background 0.15s ease' }}>
      <span style={{ position: 'absolute', top: 2, left: 0, width: 18, height: 18, borderRadius: 999, background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)', transform: on ? 'translateX(20px)' : 'translateX(2px)', transition: 'transform 0.15s ease' }} />
    </button>
  )
}

function Section({ title, badge, children, defaultOpen = false }: { title: string; badge?: React.ReactNode; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
      <div onClick={() => setOpen(p => !p)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '15px 18px', cursor: 'pointer' }}
        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = 'var(--surface2)'}
        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'transparent'}
      >
        <svg style={{ color: 'var(--text3)', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform 0.15s ease' }} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="m9 18 6-6-6-6"/></svg>
        <span style={{ fontSize: 14, fontWeight: 700, flex: 1 }}>{title}</span>
        {badge}
      </div>
      {open && children}
    </div>
  )
}

interface Props {
  darkMode: boolean
  onToggleDark: () => void
}

export default function Configuracoes({ darkMode, onToggleDark }: Props) {
  const [notifNova, setNotifNova] = useState(true)
  const [notifExcedido, setNotifExcedido] = useState(true)
  const [notifResumo, setNotifResumo] = useState(false)

  return (
    <section style={{ flex: 1, overflow: 'auto', padding: '24px 28px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ marginBottom: 4 }}>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.01em' }}>Configurações</h1>
          <span style={{ fontSize: 13, color: 'var(--text3)' }}>Dados institucionais, canal oficial e preferências da plataforma</span>
        </div>

        <Section title="Dados da prefeitura" defaultOpen>
          <div style={{ padding: '4px 18px 18px 43px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              { label: 'Razão social', value: 'Prefeitura Municipal de Muriaé' },
              { label: 'CNPJ', value: '17.947.581/0001-76' },
              { label: 'Endereço', value: 'Av. Maestro Sansão, 236 — Centro, Muriaé/MG · CEP 36880-000', full: true },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 2, gridColumn: f.full ? '1 / -1' : undefined }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{f.label}</span>
                <span style={{ fontSize: 13.5, fontWeight: 500 }}>{f.value}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="WhatsApp oficial" badge={
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, background: 'var(--green-b)', color: 'var(--green-t)', borderRadius: 999, padding: '2px 10px' }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: '#22c55e' }} />Conectado
          </span>
        }>
          <div style={{ padding: '4px 18px 18px 43px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {[
              { label: 'Número conectado', value: '+55 32 3696-3300' },
              { label: 'Provedor', value: 'WhatsApp Business API (Cloud)' },
              { label: 'Nome de exibição', value: 'Prefeitura de Muriaé' },
              { label: 'Qualidade do número', value: 'Alta', color: 'var(--green-t)' },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{f.label}</span>
                <span style={{ fontSize: 13.5, fontWeight: 500, color: f.color }}>{f.value}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Agentes e atendentes" badge={<span style={{ fontSize: 12.5, color: 'var(--text3)' }}>4 cadastrados</span>}>
          <div style={{ padding: '4px 18px 14px 43px', display: 'flex', flexDirection: 'column' }}>
            {AGENTES.map((a, i) => (
              <div key={a.nome} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 0', borderBottom: i < AGENTES.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: 999, background: getAvatarColor(a.nome), color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11.5, fontWeight: 700 }}>
                  {getInitials(a.nome)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{a.nome}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{a.cargo}</div>
                </div>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: a.online ? 'var(--green-t)' : 'var(--text3)' }}>
                  <span style={{ width: 7, height: 7, borderRadius: 999, background: a.online ? '#22c55e' : 'var(--border2)' }} />
                  {a.online ? 'Online' : 'Offline'}
                </span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Notificações">
          <div style={{ padding: '4px 18px 16px 43px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Nova conversa recebida', desc: 'Alerta sonoro e badge quando um munícipe inicia atendimento', on: notifNova, toggle: () => setNotifNova(p => !p) },
              { label: 'Tempo de resposta excedido', desc: 'Avisar quando uma conversa passar de 30 min sem resposta', on: notifExcedido, toggle: () => setNotifExcedido(p => !p) },
              { label: 'Resumo diário por e-mail', desc: 'Indicadores de atendimento enviados às 18h', on: notifResumo, toggle: () => setNotifResumo(p => !p) },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>{item.desc}</div>
                </div>
                <Toggle on={item.on} onToggle={item.toggle} />
              </div>
            ))}
          </div>
        </Section>

        <Section title="Aparência" defaultOpen>
          <div style={{ padding: '4px 18px 16px 43px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>Modo escuro</div>
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>Tema escuro para toda a plataforma</div>
              </div>
              <Toggle on={darkMode} onToggle={onToggleDark} />
            </div>
          </div>
        </Section>
      </div>
    </section>
  )
}
