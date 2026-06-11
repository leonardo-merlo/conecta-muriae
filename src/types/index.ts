export type NavSection = 'municipes' | 'conversas' | 'secretarias' | 'campanhas' | 'config'

export interface Historico {
  data: string
  canal: string
  resumo: string
}

export interface Municipe {
  id: number
  nome: string
  telefone: string
  bairro: string
  status: 'Ativo' | 'Inativo'
  responsavel: string
  org: string
  cpf: string
  nascimento: string
  email: string
  historico: Historico[]
}

export interface Mensagem {
  from: 'ia' | 'municipe' | 'humano' | 'sys'
  text: string
  time?: string
  read?: boolean
  camp?: boolean
  autor?: string
}

export interface Conversa {
  id: number
  mun: number
  assunto: string
  hora: string
  unread: number
  excedida: boolean
  status: 'aberta' | 'encerrada'
  modo: 'ia' | 'humano'
  atendente: string
  protocolo: string
  secretaria: string
  tags: string[]
  msgs: Mensagem[]
}

export interface Secretaria {
  key: string
  nome: string
  sigla: string
  cor: string
  abertas: number
  resolvidas: number
  pct: number
}

export interface Demanda {
  id: string
  municipe: string
  desc: string
  data: string
  status: 'Aberta' | 'Em andamento' | 'Resolvida'
  prio: 'Alta' | 'Média' | 'Baixa'
}

export interface Campanha {
  id: number
  nome: string
  modelo: string
  data: string
  disparos: string
  taxa: string
  status: 'Concluída' | 'Agendada' | 'Rascunho' | 'Enviando'
}

export interface Agente {
  nome: string
  cargo: string
  online: boolean
}
