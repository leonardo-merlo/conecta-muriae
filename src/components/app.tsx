'use client'

import { useState, useEffect } from 'react'
import type { NavSection } from '@/types'
import { CONVERSAS } from '@/lib/data'
import Sidebar from '@/components/layout/sidebar'
import Municipes from '@/components/sections/municipes'
import Conversas from '@/components/sections/conversas'
import Secretarias from '@/components/sections/secretarias'
import Campanhas from '@/components/sections/campanhas'
import Configuracoes from '@/components/sections/configuracoes'

export default function App() {
  const [nav, setNav] = useState<NavSection>('conversas')
  const [dark, setDark] = useState(false)
  const [openConvMun, setOpenConvMun] = useState<number | null>(null)

  const unreadCount = CONVERSAS.filter(c => c.status === 'aberta').reduce((sum, c) => sum + c.unread, 0)

  useEffect(() => {
    const stored = localStorage.getItem('cm-dark')
    if (stored === '1') setDark(true)
  }, [])

  const toggleDark = () => {
    setDark(prev => {
      const next = !prev
      localStorage.setItem('cm-dark', next ? '1' : '0')
      return next
    })
  }

  const handleOpenConversa = (municipId: number) => {
    setOpenConvMun(municipId)
    setNav('conversas')
  }

  return (
    <div className={dark ? 'dark' : ''} style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)', color: 'var(--text)', fontSize: 14 }}>
      <Sidebar active={nav} onNav={setNav} unreadCount={unreadCount} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {nav === 'municipes' && <Municipes onOpenConversa={handleOpenConversa} />}
        {nav === 'conversas' && <Conversas initialConvId={openConvMun} key={openConvMun ?? 'default'} />}
        {nav === 'secretarias' && <Secretarias />}
        {nav === 'campanhas' && <Campanhas />}
        {nav === 'config' && <Configuracoes darkMode={dark} onToggleDark={toggleDark} />}
      </main>
    </div>
  )
}
