import type { Municipe, Conversa, Secretaria, Demanda, Campanha, Agente } from '@/types'

export const MUNICIPES: Municipe[] = [
  { id: 1, nome: 'Maria das Graças Oliveira', telefone: '(32) 98401-2233', bairro: 'Centro', status: 'Ativo', responsavel: 'Ana Paula Ferreira', org: '—', cpf: '084.221.336-09', nascimento: '14/03/1962', email: 'mgracas.oliveira@gmail.com', historico: [
    { data: '09/06/2026', canal: 'WhatsApp', resumo: 'Negociação de parcelamento de IPTU com débito de 2024' },
    { data: '02/06/2026', canal: 'Campanha', resumo: 'Recebeu campanha "IPTU 2026 — Desconto à vista"' },
    { data: '21/05/2026', canal: 'WhatsApp', resumo: 'Solicitou reparo de sinalização na Praça João Pinheiro' }] },
  { id: 2, nome: 'José Geraldo Soares', telefone: '(32) 98812-7456', bairro: 'Laranjal', status: 'Ativo', responsavel: 'Carlos Mendes', org: 'Assoc. de Moradores do Laranjal', cpf: '132.448.901-22', nascimento: '02/08/1955', email: 'jgeraldo.soares@hotmail.com', historico: [
    { data: '26/05/2026', canal: 'WhatsApp', resumo: 'Reportou boca de lobo entupida — protocolo OBR-1027' },
    { data: '20/05/2026', canal: 'WhatsApp', resumo: 'Matrícula fora do prazo resolvida pela Educação' }] },
  { id: 3, nome: 'Antônio Carlos Pereira', telefone: '(32) 99105-3344', bairro: 'Bom Pastor', status: 'Ativo', responsavel: 'Juliana Rocha', org: 'Padaria Pão da Serra', cpf: '201.337.448-55', nascimento: '11/11/1978', email: 'antonio.padaria@gmail.com', historico: [
    { data: '05/06/2026', canal: 'WhatsApp', resumo: 'Renovação de alvará de funcionamento — em análise' },
    { data: '31/05/2026', canal: 'Campanha', resumo: 'Participou do mutirão pet (castração)' }] },
  { id: 4, nome: 'Conceição Aparecida Silva', telefone: '(32) 98477-9012', bairro: 'Aeroporto', status: 'Inativo', responsavel: 'Carlos Mendes', org: '—', cpf: '044.892.117-30', nascimento: '29/01/1948', email: 'conceicao.ap@gmail.com', historico: [
    { data: '08/06/2026', canal: 'WhatsApp', resumo: 'Atualização do CadÚnico — agendada no CRAS Centro' },
    { data: '18/05/2026', canal: 'Campanha', resumo: 'Recebeu lembrete de vacinação antirrábica' }] },
  { id: 5, nome: 'Sebastião Resende', telefone: '(32) 98933-4587', bairro: 'Barra', status: 'Ativo', responsavel: 'Ana Paula Ferreira', org: '—', cpf: '156.220.789-01', nascimento: '07/06/1959', email: 'sebastiao.resende@yahoo.com.br', historico: [
    { data: '05/06/2026', canal: 'WhatsApp', resumo: 'Solicitou tapa-buraco na Rua Padre Arnaldo Jansen' },
    { data: '19/05/2026', canal: 'WhatsApp', resumo: 'Auxílio-aluguel após enchente — em andamento' }] },
  { id: 6, nome: 'Luzia Helena Campos', telefone: '(32) 99214-6678', bairro: 'Porto', status: 'Ativo', responsavel: 'Juliana Rocha', org: '—', cpf: '098.554.332-78', nascimento: '23/09/1971', email: 'luzia.campos@gmail.com', historico: [
    { data: '06/06/2026', canal: 'WhatsApp', resumo: 'Pedido de poda de árvore na Rua do Porto, 88' },
    { data: '27/05/2026', canal: 'WhatsApp', resumo: 'Visita do agente de saúde concluída' }] },
  { id: 7, nome: 'Geraldo Magela Fonseca', telefone: '(32) 98345-8821', bairro: 'Dornelas', status: 'Ativo', responsavel: 'Beatriz Drumond', org: 'Sindicato dos Produtores Rurais', cpf: '233.109.665-14', nascimento: '15/05/1966', email: 'gmagela.fonseca@gmail.com', historico: [
    { data: '07/06/2026', canal: 'WhatsApp', resumo: 'Poste apagado na estrada de Dornelas — ILU-887' },
    { data: '21/05/2026', canal: 'WhatsApp', resumo: 'Orientação sobre ISS para produtor rural' }] },
  { id: 8, nome: 'Rosângela Martins', telefone: '(32) 98590-1147', bairro: 'São Joaquim', status: 'Ativo', responsavel: 'Carlos Mendes', org: '—', cpf: '177.443.290-66', nascimento: '03/12/1983', email: 'rosangela.martins83@gmail.com', historico: [
    { data: '08/06/2026', canal: 'WhatsApp', resumo: 'Remarcação de consulta na ESF Bom Pastor' },
    { data: '26/05/2026', canal: 'WhatsApp', resumo: 'Cardápio celíaco aprovado para a filha na rede municipal' }] },
  { id: 9, nome: 'João Batista Vieira', telefone: '(32) 99178-5503', bairro: 'Padre Tiago', status: 'Inativo', responsavel: 'Juliana Rocha', org: '—', cpf: '065.778.912-40', nascimento: '19/04/1951', email: 'jbvieira51@gmail.com', historico: [
    { data: '25/05/2026', canal: 'WhatsApp', resumo: 'Emitiu 2ª via de guia de IPTU pelo atendimento IA' },
    { data: '30/05/2026', canal: 'WhatsApp', resumo: 'Transporte para hemodiálise — acompanhamento' }] },
  { id: 10, nome: 'Aparecida de Fátima Souza', telefone: '(32) 98622-3390', bairro: 'Santa Terezinha', status: 'Ativo', responsavel: 'Ana Paula Ferreira', org: '—', cpf: '142.665.880-23', nascimento: '08/10/1957', email: 'cida.fatima@hotmail.com', historico: [
    { data: '22/05/2026', canal: 'WhatsApp', resumo: 'Árvore com risco de queda — vistoria agendada' },
    { data: '04/06/2026', canal: 'WhatsApp', resumo: 'Cesta básica emergencial entregue' }] },
  { id: 11, nome: 'Wellington Drumond', telefone: '(32) 99340-7768', bairro: 'Centro', status: 'Ativo', responsavel: 'Beatriz Drumond', org: 'Drumond Materiais de Construção', cpf: '310.225.447-89', nascimento: '27/02/1989', email: 'wellington@drumondmateriais.com.br', historico: [
    { data: '07/06/2026', canal: 'WhatsApp', resumo: 'Solicitou vaga em creche no Centro — EDU-3024' },
    { data: '24/05/2026', canal: 'WhatsApp', resumo: 'Denúncia de foco de dengue resolvida em 48h' }] },
  { id: 12, nome: 'Marlene Castro Nunes', telefone: '(32) 98756-2214', bairro: 'Laranjal', status: 'Ativo', responsavel: 'Carlos Mendes', org: '—', cpf: '089.336.554-12', nascimento: '30/07/1969', email: 'marlene.cnunes@gmail.com', historico: [
    { data: '04/06/2026', canal: 'WhatsApp', resumo: 'Agendou mamografia pelo atendimento IA' },
    { data: '02/06/2026', canal: 'WhatsApp', resumo: 'Inscrição no mutirão de castração — confirmada' }] },
]

export const CONVERSAS: Conversa[] = [
  { id: 1, mun: 1, assunto: 'IPTU 2026 — parcelamento', hora: '10:42', unread: 0, excedida: false, status: 'aberta', modo: 'humano', atendente: 'Ana Paula Ferreira', protocolo: 'FAZ-5044', secretaria: 'Fazenda', tags: ['IPTU', 'Fazenda'], msgs: [
    { from: 'ia', text: 'Olá, Maria das Graças! A Prefeitura de Muriaé informa: o IPTU 2026 pago à vista até 30/06 tem 10% de desconto. Emita sua guia em muriae.mg.gov.br/iptu ou responda QUERO SABER MAIS.', time: '09:14', read: true, camp: true },
    { from: 'municipe', text: 'Quero saber mais!', time: '09:31', read: true },
    { from: 'ia', text: 'Perfeito! Você pode pagar à vista com 10% de desconto até 30/06 ou parcelar em até 10x sem juros. A guia sai na hora por aqui mesmo. Quer que eu emita a sua?', time: '09:31', read: true },
    { from: 'municipe', text: 'Consigo parcelar mesmo tendo um débito de 2024?', time: '09:48', read: true },
    { from: 'ia', text: 'Para débitos de anos anteriores é preciso analisar o caso com a Secretaria de Fazenda. Vou te transferir para um atendente, tudo bem?', time: '09:48', read: true },
    { from: 'municipe', text: 'Pode sim, obrigada.', time: '09:50', read: true },
    { from: 'sys', text: 'Conversa atribuída a Ana Paula Ferreira · Secretaria de Fazenda' },
    { from: 'humano', text: 'Bom dia, Maria! Aqui é a Ana Paula, da Fazenda. Verifiquei seu cadastro: o débito de 2024 pode entrar no REFIS Municipal com até 90% de desconto nos juros. Posso simular junto com o IPTU 2026?', time: '10:42', read: true }]
  },
  { id: 2, mun: 5, assunto: 'Buraco na via', hora: '09:12', unread: 2, excedida: true, status: 'aberta', modo: 'ia', atendente: '—', protocolo: 'OBR-1042', secretaria: 'Obras', tags: ['Obras', 'Zeladoria'], msgs: [
    { from: 'municipe', text: 'Bom dia. Tem um buraco enorme na Rua Padre Arnaldo Jansen, perto do número 140. Já furou o pneu de duas motos essa semana.', time: '08:55', read: true },
    { from: 'ia', text: 'Bom dia, Sebastião! Registrei sua solicitação de tapa-buraco com o protocolo OBR-1042. A equipe da Secretaria de Obras tem até 5 dias úteis para a vistoria. Quer receber as atualizações por aqui?', time: '08:55', read: true },
    { from: 'municipe', text: 'Quero sim, por favor. E se puder agilizar, é bem movimentado ali.', time: '09:12', read: false }]
  },
  { id: 3, mun: 3, assunto: 'Renovação de alvará', hora: '08:47', unread: 0, excedida: false, status: 'aberta', modo: 'ia', atendente: '—', protocolo: 'FAZ-5039', secretaria: 'Fazenda', tags: ['Alvará', 'Empresa'], msgs: [
    { from: 'municipe', text: 'Preciso renovar o alvará de funcionamento da minha padaria. Como faço?', time: '08:40', read: true },
    { from: 'ia', text: 'Olá, Antônio! A renovação é feita online: 1) acesse muriae.mg.gov.br/alvara, 2) informe o CNPJ, 3) anexe o comprovante do corpo de bombeiros. A taxa de 2026 é R$ 187,40. Posso emitir a guia de pagamento por aqui?', time: '08:41', read: true },
    { from: 'municipe', text: 'Pode emitir sim. O laudo dos bombeiros venceu mês passado, isso atrapalha?', time: '08:47', read: true },
    { from: 'ia', text: 'Sem problema: a renovação aceita protocolo de agendamento da vistoria. O Corpo de Bombeiros de Muriaé atende pelo 193 ou agendamento online. Enviei a guia em PDF acima. ✅', time: '08:47', read: true }]
  },
  { id: 4, mun: 6, assunto: 'Poda de árvore', hora: 'Ontem', unread: 1, excedida: true, status: 'aberta', modo: 'ia', atendente: '—', protocolo: 'MAM-4031', secretaria: 'Meio Ambiente', tags: ['Meio Ambiente'], msgs: [
    { from: 'municipe', text: 'Boa tarde, os galhos da árvore na Rua do Porto, 88 estão encostando na fiação. Tem como podar?', time: 'Ontem 16:20', read: true },
    { from: 'ia', text: 'Boa tarde, Luzia! Abri a solicitação MAM-4031 para a Secretaria de Meio Ambiente. Quando há risco com fiação, a vistoria é priorizada junto à Energisa. Prazo estimado: 3 dias úteis.', time: 'Ontem 16:21', read: true },
    { from: 'municipe', text: 'Tá bom, fico no aguardo. Hoje deu faísca de novo!', time: 'Ontem 18:02', read: false }]
  },
  { id: 5, mun: 7, assunto: 'Iluminação pública', hora: 'Ontem', unread: 0, excedida: false, status: 'aberta', modo: 'ia', atendente: '—', protocolo: 'ILU-887', secretaria: 'Obras', tags: ['Iluminação'], msgs: [
    { from: 'municipe', text: 'O poste em frente ao nº 412 da estrada de Dornelas está apagado há uma semana.', time: 'Ontem 19:33', read: true },
    { from: 'ia', text: 'Olá, Geraldo! Registrei a ocorrência ILU-887. A manutenção de iluminação pública tem prazo de 72h. Você receberá a confirmação do reparo por aqui.', time: 'Ontem 19:33', read: true }]
  },
  { id: 6, mun: 8, assunto: 'Remarcação de consulta', hora: 'Ontem', unread: 0, excedida: false, status: 'aberta', modo: 'humano', atendente: 'Juliana Rocha', protocolo: 'SAU-2061', secretaria: 'Saúde', tags: ['Saúde', 'ESF'], msgs: [
    { from: 'municipe', text: 'Preciso remarcar minha consulta de quinta na ESF Bom Pastor, vou estar viajando.', time: 'Ontem 11:05', read: true },
    { from: 'ia', text: 'Olá, Rosângela! Encontrei horários na próxima semana: terça 14h ou quarta 9h30. Qual prefere?', time: 'Ontem 11:05', read: true },
    { from: 'municipe', text: 'Pode ser quarta, mas queria saber se o Dr. Henrique vai atender.', time: 'Ontem 11:20', read: true },
    { from: 'sys', text: 'Conversa atribuída a Juliana Rocha · Secretaria de Saúde' },
    { from: 'humano', text: 'Oi, Rosângela! Confirmei com a unidade: quarta 9h30 será com o Dr. Henrique sim. Já deixei remarcado, você recebe o lembrete um dia antes. 😊', time: 'Ontem 11:48', read: true }]
  },
  { id: 7, mun: 11, assunto: 'Vaga em creche', hora: 'Seg', unread: 0, excedida: false, status: 'aberta', modo: 'ia', atendente: '—', protocolo: 'EDU-3024', secretaria: 'Educação', tags: ['Educação', 'Creche'], msgs: [
    { from: 'municipe', text: 'Como está a fila de vaga em creche no Centro? Inscrevi meu filho em abril.', time: 'Seg 10:14', read: true },
    { from: 'ia', text: 'Olá, Wellington! Seu protocolo EDU-3024 está na posição 7 da fila do CMEI Centro. Novas turmas abrem em agosto e você será avisado automaticamente por aqui.', time: 'Seg 10:14', read: true }]
  },
  { id: 9, mun: 9, assunto: '2ª via de IPTU', hora: '28/05', unread: 0, excedida: false, status: 'encerrada', modo: 'ia', atendente: '—', protocolo: 'FAZ-5026', secretaria: 'Fazenda', tags: ['IPTU'], msgs: [
    { from: 'municipe', text: 'Perdi a guia do IPTU, consigo a segunda via por aqui?', time: '25/05 14:10', read: true },
    { from: 'ia', text: 'Consegue sim, João! Localizei seu imóvel no Padre Tiago. Segue a 2ª via em PDF com vencimento atualizado para 10/06. 📄', time: '25/05 14:10', read: true },
    { from: 'municipe', text: 'Recebi, muito obrigado!', time: '25/05 14:22', read: true },
    { from: 'sys', text: 'Conversa encerrada · Avaliação do munícipe: ★★★★★' }]
  },
  { id: 10, mun: 4, assunto: 'Vacinação antirrábica', hora: '20/05', unread: 0, excedida: false, status: 'encerrada', modo: 'ia', atendente: '—', protocolo: '—', secretaria: 'Saúde', tags: ['Vacinação'], msgs: [
    { from: 'ia', text: 'Conceição, a vacinação antirrábica gratuita acontece em 23/05 no bairro Aeroporto. Leve seu pet e a carteirinha de vacinação.', time: '18/05 09:00', read: true, camp: true },
    { from: 'municipe', text: 'Obrigada pelo aviso, vou levar meus dois gatos.', time: '18/05 10:15', read: true },
    { from: 'sys', text: 'Conversa encerrada automaticamente após 48h sem novas mensagens' }]
  },
]

export const SECRETARIAS: Secretaria[] = [
  { key: 'obras', nome: 'Secretaria de Obras', sigla: 'OB', cor: '#1a56db', abertas: 38, resolvidas: 61, pct: 54 },
  { key: 'saude', nome: 'Secretaria de Saúde', sigla: 'SA', cor: '#16a34a', abertas: 22, resolvidas: 74, pct: 78 },
  { key: 'educacao', nome: 'Secretaria de Educação', sigla: 'ED', cor: '#7c3aed', abertas: 12, resolvidas: 49, pct: 81 },
  { key: 'ambiente', nome: 'Secretaria de Meio Ambiente', sigla: 'MA', cor: '#0d9488', abertas: 19, resolvidas: 31, pct: 62 },
  { key: 'fazenda', nome: 'Secretaria de Fazenda', sigla: 'FZ', cor: '#d97706', abertas: 17, resolvidas: 40, pct: 70 },
  { key: 'social', nome: 'Secretaria de Assistência Social', sigla: 'AS', cor: '#dc2626', abertas: 24, resolvidas: 47, pct: 66 },
]

export const DEMANDAS: Record<string, Demanda[]> = {
  obras: [
    { id: 'OBR-1042', municipe: 'Sebastião Resende', desc: 'Tapa-buraco na Rua Padre Arnaldo Jansen, nº 140', data: '05/06/2026', status: 'Em andamento', prio: 'Alta' },
    { id: 'OBR-1038', municipe: 'Luzia Helena Campos', desc: 'Recapeamento da Av. dos Estudantes', data: '03/06/2026', status: 'Aberta', prio: 'Média' },
    { id: 'OBR-1031', municipe: 'Wellington Drumond', desc: 'Calçada afundando na Rua Coronel Domiciano', data: '28/05/2026', status: 'Em andamento', prio: 'Média' },
    { id: 'OBR-1027', municipe: 'José Geraldo Soares', desc: 'Boca de lobo entupida no Laranjal', data: '26/05/2026', status: 'Resolvida', prio: 'Alta' },
    { id: 'OBR-1019', municipe: 'Maria das Graças Oliveira', desc: 'Sinalização apagada na Praça João Pinheiro', data: '21/05/2026', status: 'Resolvida', prio: 'Baixa' },
    { id: 'OBR-1015', municipe: 'Geraldo Magela Fonseca', desc: 'Ponte de madeira danificada — zona rural de Dornelas', data: '19/05/2026', status: 'Aberta', prio: 'Alta' },
  ],
  saude: [
    { id: 'SAU-2061', municipe: 'Rosângela Martins', desc: 'Remarcação de consulta na ESF Bom Pastor', data: '08/06/2026', status: 'Resolvida', prio: 'Baixa' },
    { id: 'SAU-2058', municipe: 'Aparecida de Fátima Souza', desc: 'Agendamento de consulta especializada em oftalmologia', data: '06/06/2026', status: 'Em andamento', prio: 'Média' },
    { id: 'SAU-2052', municipe: 'João Batista Vieira', desc: 'Transporte para hemodiálise — 3x por semana', data: '30/05/2026', status: 'Em andamento', prio: 'Alta' },
    { id: 'SAU-2047', municipe: 'Marlene Castro Nunes', desc: 'Agendamento de mamografia preventiva', data: '04/06/2026', status: 'Resolvida', prio: 'Baixa' },
  ],
  educacao: [
    { id: 'EDU-3024', municipe: 'Wellington Drumond', desc: 'Solicitação de vaga em creche — CMEI Centro', data: '07/06/2026', status: 'Aberta', prio: 'Média' },
    { id: 'EDU-3021', municipe: 'Rosângela Martins', desc: 'Cardápio celíaco para aluna na rede municipal', data: '26/05/2026', status: 'Resolvida', prio: 'Alta' },
    { id: 'EDU-3018', municipe: 'José Geraldo Soares', desc: 'Matrícula fora do prazo — 1º ano', data: '20/05/2026', status: 'Resolvida', prio: 'Média' },
  ],
  ambiente: [
    { id: 'MAM-4031', municipe: 'Luzia Helena Campos', desc: 'Poda de árvore encostando na fiação — Rua do Porto, 88', data: '06/06/2026', status: 'Em andamento', prio: 'Alta' },
    { id: 'MAM-4028', municipe: 'Wellington Drumond', desc: 'Denúncia de foco de dengue — calçada do nº 55', data: '24/05/2026', status: 'Resolvida', prio: 'Alta' },
    { id: 'MAM-4022', municipe: 'Marlene Castro Nunes', desc: 'Inscrição no mutirão de castração — 24/06', data: '02/06/2026', status: 'Resolvida', prio: 'Baixa' },
  ],
  fazenda: [
    { id: 'FAZ-5044', municipe: 'Maria das Graças Oliveira', desc: 'Parcelamento IPTU 2026 + REFIS débito 2024', data: '09/06/2026', status: 'Em andamento', prio: 'Média' },
    { id: 'FAZ-5039', municipe: 'Antônio Carlos Pereira', desc: 'Renovação de alvará — Padaria Pão da Serra', data: '05/06/2026', status: 'Em andamento', prio: 'Média' },
    { id: 'FAZ-5026', municipe: 'João Batista Vieira', desc: '2ª via de guia de IPTU', data: '25/05/2026', status: 'Resolvida', prio: 'Baixa' },
  ],
  social: [
    { id: 'ASS-1033', municipe: 'Sebastião Resende', desc: 'Auxílio-aluguel após enchente — análise social', data: '19/05/2026', status: 'Em andamento', prio: 'Alta' },
    { id: 'ASS-1028', municipe: 'Conceição Aparecida Silva', desc: 'Atualização do CadÚnico no CRAS Centro', data: '08/06/2026', status: 'Aberta', prio: 'Média' },
    { id: 'ASS-1025', municipe: 'Aparecida de Fátima Souza', desc: 'Cesta básica emergencial', data: '04/06/2026', status: 'Resolvida', prio: 'Alta' },
  ],
}

export const CAMPANHAS: Campanha[] = [
  { id: 1, nome: 'IPTU 2026 — Desconto à vista', modelo: 'promo_iptu', data: '01/06/2026', disparos: '5.204', taxa: '62%', status: 'Concluída' },
  { id: 2, nome: 'Vacinação antirrábica — Junho', modelo: 'lembrete_vacina', data: '10/06/2026', disparos: '3.817', taxa: '55%', status: 'Concluída' },
  { id: 3, nome: 'Mutirão de castração — Julho', modelo: 'aviso_consulta_saude', data: '24/06/2026', disparos: '—', taxa: '—', status: 'Agendada' },
  { id: 4, nome: 'Abertura de matrículas 2027', modelo: 'abertura_escola', data: '—', disparos: '—', taxa: '—', status: 'Rascunho' },
]

export const AGENTES: Agente[] = [
  { nome: 'Ana Paula Ferreira', cargo: 'Coordenadora de Atendimento', online: true },
  { nome: 'Carlos Mendes', cargo: 'Atendente', online: true },
  { nome: 'Juliana Rocha', cargo: 'Atendente', online: false },
  { nome: 'Beatriz Drumond', cargo: 'Estagiária', online: false },
]

export const AVATAR_COLORS = ['#1a56db', '#0d9488', '#d97706', '#dc2626', '#7c3aed', '#16a34a']

export function getAvatarColor(str: string): string {
  const index = str.charCodeAt(0) % AVATAR_COLORS.length
  return AVATAR_COLORS[index]
}

export function getInitials(nome: string): string {
  const parts = nome.split(' ')
  if (parts.length >= 2) return parts[0][0] + parts[1][0]
  return nome.slice(0, 2).toUpperCase()
}

export const TEMPLATES = [
  { id: 'promo_iptu', categoria: 'UTILITY', desc: 'Notificação de desconto no IPTU', texto: 'Olá, {{nome}}! 👋\n\nA Prefeitura de Muriaé informa: seu IPTU 2026 pago à vista até *30/06* tem *10% de desconto*.\n\nEmita sua guia em muriae.mg.gov.br/iptu ou responda com QUERO SABER MAIS.\n\nPrefeitura de Muriaé 🏛️', vars: '{{nome}} → nome do munícipe' },
  { id: 'aviso_consulta_saude', categoria: 'UTILITY', desc: 'Lembrete de consulta agendada', texto: 'Olá, {{nome}}! 🏥\n\nLembrete: você tem uma consulta agendada na *{{unidade}}* em {{data}} às {{hora}}.\n\nConfirme sua presença respondendo SIM ou ligue 3696-3300.\n\nSecretaria de Saúde — Prefeitura de Muriaé', vars: '{{nome}}, {{unidade}}, {{data}}, {{hora}}' },
  { id: 'lembrete_vacina', categoria: 'UTILITY', desc: 'Campanha de vacinação/castração', texto: 'Olá, {{nome}}! 🐾\n\nA *vacinação antirrábica gratuita* acontece em {{data}} no bairro {{bairro}}. Leve seu pet e a carteirinha de vacinação.\n\nPrefeitura de Muriaé — Meio Ambiente', vars: '{{nome}}, {{data}}, {{bairro}}' },
  { id: 'abertura_escola', categoria: 'MARKETING', desc: 'Abertura de matrículas escolares', texto: 'Olá, {{nome}}! 📚\n\nAs matrículas para o ano letivo de 2027 estão abertas! Realize a matrícula até {{prazo}} em qualquer escola da rede municipal.\n\nDocumentos: RG, CPF, comprovante de residência.\n\nSecretaria de Educação — Prefeitura de Muriaé', vars: '{{nome}}, {{prazo}}' },
]
