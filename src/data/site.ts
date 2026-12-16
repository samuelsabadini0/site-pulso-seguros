// Conteúdo da home da Pulso Seguros, num lugar só.
// Textos conforme as pranchas do retorno v1 (10 dez 2026), que seguem a planilha
// "Pulso_Novo Site_Conteúdo para design_101226".

export const contato = {
  whatsapp: 'https://wa.me/551135093239',
  telefone: '(11) 3509-3239',
  telefoneHref: 'tel:+551135093239',
  horario: ['De segunda a sexta-feira,', 'das 9h às 19h'],
};

// Índice de seguros (brandbook 7.1 e 7.2.3): coluna 1 = principais, coluna 2 = demais.
export const segurosVoce = {
  col1: ['Seguro Auto', 'Seguro Residencial', 'Seguro Moto', 'Seguro Bike', 'Plano de Saúde Pet', 'Seguro Celular e Portáteis', 'Seguro Viagem'],
  col2: ['Seguro de Vida', 'Seguro Fiança Locatícia', 'Seguro Risco de Engenharia'],
};

export const segurosEmpresas = {
  col1: ['Plano de Saúde Empresarial', 'Seguro Empresarial', 'Seguro de Vida Empresarial', 'Plano Odontológico Empresarial', 'Seguro RC Profissional E&O', 'Seguro Cyber', 'Seguro Fiança Empresarial'],
  col2: ['Seguro Garantia', 'Seguro D&O', 'Seguro RC Eventos', 'Seguro de Equipamentos', 'Seguro para Estagiários', 'Seguro Risco de Engenharia'],
};

export const todos = (g: { col1: string[]; col2: string[] }) => [...g.col1, ...g.col2];

export const projetos = {
  title: 'Projetos e Parcerias',
  text: 'Para oferecer seguro aos clientes da sua empresa ou cuidar de todos os seguros dela.',
};

// Cards da seção Seguros: nome completo, igual ao do menu
export const cardsSeguros = [
  { title: 'Seguro Auto', q: 'Mudou a rotina do carro?' },
  { title: 'Seguro Residencial', q: 'Mudou de casa?' },
  { title: 'Seguro Moto', q: 'Começou a usar a moto todo dia?' },
  { title: 'Seguro Celular e Portáteis', q: 'Celular, notebook, câmera: o que sai de casa com você?' },
  { title: 'Seguro Viagem', q: 'Vai viajar?' },
  { title: 'Plano de Saúde Empresarial', q: 'Vai oferecer plano de saúde para a equipe?' },
  { title: 'Seguro Empresarial', q: 'Abriu a empresa ou mudou de endereço?' },
  { title: 'Seguro RC Profissional E&O', q: 'Um cliente pode questionar o seu trabalho?' },
];

// Seguradoras parceiras: SVGs em public/img/seguradoras (h = altura de exibição para equilibrar o peso visual)
export const seguradoras = [
  { id: 'berkley', name: 'Berkley', h: 46 },
  { id: 'mitsui', name: 'Mitsui Sumitomo Seguros', h: 58 },
  { id: 'pottencial', name: 'Pottencial Seguradora', h: 46 },
];

export const numeros = [
  { num: '10 anos', label: 'vendo o que dá certo e o que não dá em seguros' },
  { num: '+30', label: 'seguradoras para comparar' },
  { num: '+25', label: 'tipos de seguro' },
  { num: '96%', label: 'dos clientes renovam' },
  { num: '+28 mil', label: 'pessoas decidiram com a gente' },
  { num: '+540', label: 'empresas decidiram com a gente' },
];

export const diferenciais = [
  {
    title: 'Momento de vida e rotina mudam o seu seguro',
    text: 'CEP, tamanho da casa, quem dirige, quanto o carro roda: cada detalhe muda o preço e as opções que as seguradoras oferecem. Por isso a gente entende o seu contexto antes de comparar e recomendar.',
  },
  {
    title: 'Clareza e critério para decidir',
    text: 'Antes de você decidir, a gente mostra o que faz diferença para o seu caso. Às vezes, é um limite que não dá conta do que você tem. Outras, é ficar na seguradora em que você já está.',
  },
  {
    title: 'Várias seguradoras. Uma corretora só.',
    text: 'Do celular ao seguro da empresa, a Pulso trabalha com todos os tipos de seguro, e cada um fica na seguradora que faz mais sentido para ele.',
  },
  {
    title: 'A gente responde pelo que recomenda',
    text: 'Uma dúvida, uma mudança ou um problema com o seguro: a gente não resolve nada pela metade. O seu problema vira nosso até o fim.',
  },
];

export const passos = [
  'Você conta o seu momento ou o da sua empresa.',
  'Você vê as opções lado a lado, e a gente mostra o que faz mais sentido pra você.',
  'Você decide e contrata, online ou pelo WhatsApp.',
];

// Depoimentos reais do site atual (pulsoseguros.com.br/depoimentos), com ao menos um de empresa
export const depoimentos = [
  { name: 'Ricardo Fajnzylber', meta: 'Cliente desde 2007', quote: 'Meu relacionamento com a Pulso ao longo dos anos tem sido pautado por um ótimo e proativo atendimento e correto aconselhamento sobre as coberturas adequadas às minhas necessidades.' },
  { name: 'Evandro Gorgonio', meta: 'Empresa · Cliente desde 2015', quote: 'Destaco o atendimento da equipe comercial e pós-venda, pois sempre que precisamos de algo temos um suporte fora de série! A linha direta entre os colaboradores e a corretora é algo que nos auxilia muito com a certeza de que as dúvidas e problemas serão sempre sanados com a maior agilidade possível.' },
  { name: 'Marcia Fernandes', meta: 'Cliente desde 2009', quote: 'Há muito tempo utilizo os serviços da corretora pela segurança e pela qualidade das informações que me são oferecidas. O atendimento é excepcional. Sei que me apresentam sempre as melhores opções de mercado e há um follow up dos prazos que é perfeito, o que me deixa muito tranquila.' },
  { name: 'Francisco Camargo', meta: 'Cliente desde 1996', quote: 'Tanto os seguros pessoais quanto os da minha empresa são administrados pela Pulso. Assim me organizo melhor, usufruo dos serviços, seus especialistas e ótimas condições comerciais.' },
  { name: 'Adriane Rickli', meta: 'Cliente desde 2007', quote: 'Sou cliente há anos porque reconheço o que espero de uma corretora de seguros: eficiência no atendimento, confiabilidade nas informações e agilidade nos processos. A equipe sempre se mostrou ágil, atenta e pronta para tornar a minha vida mais fácil. Recomendo!' },
];

// Os 12 depoimentos de pulsoseguros.com.br/depoimentos, na ordem da página (usados na home editorial).
// Texto como está lá, só com acertos de grafia (pós-venda, vírgula depois de "Pulso Seguros").
export const depoimentosTodos = [
  { name: 'Ricardo Fajnzylber', meta: 'Cliente desde 2007', quote: 'Meu relacionamento com a Pulso ao longo dos anos tem sido pautado por um ótimo e proativo atendimento e correto aconselhamento sobre as coberturas adequadas às minhas necessidades.' },
  { name: 'Lígia A. Fabrini', meta: 'Cliente desde 1998', quote: 'Sou cliente da corretora há mais de 20 anos e além da confiança que tenho no trabalho da empresa, tenho sido sempre bem atendida. Nesta nova fase, com a Pulso Seguros, desejo sucesso e espero poder continuar contando com os bons serviços da empresa.' },
  { name: 'Marcia Fernandes', meta: 'Cliente desde 2009', quote: 'Há muito tempo utilizo os serviços da corretora pela segurança e pela qualidade das informações que me são oferecidas. O atendimento é excepcional. Sei que me apresentam sempre as melhores opções de mercado e há um follow up dos prazos que é perfeito, o que me deixa muito tranquila.' },
  { name: 'Adriane Rickli', meta: 'Cliente desde 2007', quote: 'Sou cliente há anos porque reconheço o que espero de uma corretora de seguros: eficiência no atendimento, confiabilidade nas informações e agilidade nos processos. A equipe sempre se mostrou ágil, atenta e pronta para tornar a minha vida mais fácil. Recomendo!' },
  { name: 'Renato Chapchap', meta: 'Cliente desde 2014', quote: 'A Pulso sempre me auxilia quanto às melhores soluções de seguro. O atendimento é efetivo e confiável.' },
  { name: 'Eduardo Bruder', meta: 'Empresa · Cliente desde 2003', quote: 'Contamos há anos com a corretora, garantindo da melhor forma a segurança de nosso negócio, funcionários e nossos bebês. O Primetime é um centro de excelência na fase que faz mais diferença para a vida toda: os primeiros 3 anos. A corretora nos permite a tranquilidade para ter foco no que sabemos fazer.' },
  { name: 'Devanir Silva', meta: 'Cliente desde 2009', quote: 'A fidelização de parceria se estabelece através de confiança, profissionalismo, capacidade técnica e relacionamento atencioso. Estes atributos sempre estiveram presentes no meu longo relacionamento comercial com a corretora.' },
  { name: 'Rodrigo Dalhe', meta: 'Cliente desde 2003', quote: 'A corretora que transparece confiança, agilidade e eficiência!' },
  { name: 'Evandro Gorgonio', meta: 'Empresa · Cliente desde 2015', quote: 'Destaco o atendimento da equipe comercial e pós-venda, pois sempre que precisamos de algo temos um suporte fora de série! A linha direta entre os colaboradores e a corretora é algo que nos auxilia muito com a certeza de que as dúvidas e problemas serão sempre sanados com a maior agilidade possível.' },
  { name: 'Francisco Camargo', meta: 'Cliente desde 1996', quote: 'Tanto os seguros pessoais quanto os da minha empresa são administrados pela Pulso. Assim me organizo melhor, usufruo dos serviços, seus especialistas e ótimas condições comerciais.' },
  { name: 'Elio Lima', meta: 'Cliente desde 2010', quote: 'A Pulso Seguros tem me dado apoio ao longo dos últimos anos. Sempre que precisei fui muito bem amparado. A equipe é muito atenciosa e realmente preocupada em atender as nossas necessidades, trazendo melhores condições para viabilizar as negociações.' },
  { name: 'Amarilis Sardenberg', meta: 'Cliente desde 2005', quote: 'Somos clientes da corretora há anos. Nossa lealdade decorre do tratamento eficiente, profissional e simpático que sempre recebemos. Com tantas coisas para organizar no dia a dia, o apoio deles é fundamental para que nossos bens estejam com a cobertura adequada.' },
];

export const atendimento = [
  { title: 'Na cotação', text: 'Você sabe desde o começo quanto tempo leva. Algumas opções saem na hora, outras pedem uma análise da seguradora.' },
  { title: 'Na hora de usar o seguro', text: 'Você avisa a seguradora e fala com a gente. Daí em diante, a gente orienta e acompanha cada passo.' },
  { title: 'Na renovação', text: 'A gente revisa o seguro com você, em vez de só renovar no automático.' },
  { title: 'Concierge Pulso', text: 'Nos planos de saúde e odonto das empresas, a equipe fala direto com o nosso Concierge, sem passar pelo RH.' },
];

export const redes = [
  { name: 'Instagram', icon: 's-instagram', href: '#' },
  { name: 'LinkedIn', icon: 's-linkedin', href: '#' },
  { name: 'YouTube', icon: 's-youtube', href: '#' },
  { name: 'Facebook', icon: 's-facebook', href: '#' },
];

export const legal =
  'Pulso Corretora de Seguros e Serviços de Internet Ltda. · CNPJ 11.862.220/0001-40 · Registro SUSEP nº 202037915 · R. Dr. Renato Paes de Barros, 750, conjunto 111, Itaim Bibi, São Paulo, SP, 04530-001';
