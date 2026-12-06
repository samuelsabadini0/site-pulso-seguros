// Conteúdo da home da Pulso Seguros, num lugar só.
import blogAuto from '../assets/img/blog-auto.jpg';
import blogCasa from '../assets/img/blog-casa.jpg';
import blogUso from '../assets/img/blog-uso.jpg';

export const contato = {
  whatsapp: 'https://wa.me/551135093239',
  telefone: '(11) 3509-3239',
  telefoneHref: 'tel:+551135093239',
  horario: ['De segunda a sexta-feira,', 'das 9h às 19h'],
};

export const segurosVoce = [
  'Seguro Auto',
  'Seguro Residencial',
  'Seguro Moto',
  'Seguro Bike',
  'Plano de Saúde Pet',
  'Seguro Celular e Portáteis',
  'Seguro Viagem',
  'Seguro de Vida',
  'Seguro Fiança Locatícia',
  'Seguro Risco de Engenharia',
];

export const segurosEmpresas = [
  'Plano de Saúde Empresarial',
  'Seguro Empresarial',
  'Seguro de Vida Empresarial',
  'Plano Odontológico Empresarial',
  'Seguro RC Profissional E&O',
  'Seguro Cyber',
  'Seguro Fiança Empresarial',
  'Seguro Garantia',
  'Seguro D&O',
  'Seguro RC Eventos',
  'Seguro de Equipamentos',
  'Seguro para Estagiários',
  'Seguro Risco de Engenharia',
];

export const produtosVoce = [
  { icon: 'p-auto', title: 'Auto', q: 'Mudou a rotina do carro?' },
  { icon: 'p-casa', title: 'Residencial', q: 'Mudou de casa?' },
  { icon: 'p-moto', title: 'Moto', q: 'Começou a usar a moto todo dia?' },
  { icon: 'p-celular', title: 'Celular e Portáteis', q: 'Celular, notebook, câmera: o que sai de casa com você?' },
  { icon: 'p-viagem', title: 'Viagem', q: 'Vai viajar?' },
];

export const produtosEmpresas = [
  { icon: 'p-saude', title: 'Plano de Saúde Empresarial', q: 'Vai oferecer plano de saúde para a equipe?' },
  { icon: 'p-empresa', title: 'Seguro Empresarial', q: 'Abriu a empresa ou mudou de endereço?' },
  { icon: 'p-rc', title: 'Seguro RC Profissional E&O', q: 'Um cliente pode questionar o seu trabalho?' },
];

export const numeros = [
  { count: 30, prefix: '+', label: 'seguradoras para comparar' },
  { count: 25, prefix: '+', label: 'tipos de seguro' },
  { count: 96, suffix: '%', label: 'dos clientes renovam' },
];

export const diferenciais = [
  {
    title: 'Momento de vida e rotina mudam o seu seguro',
    text: 'CEP, tamanho da casa, quem dirige, quanto o carro roda: cada detalhe muda o preço e as opções que as seguradoras oferecem. Por isso a gente entende o seu contexto antes de comparar e recomendar.',
  },
  {
    title: 'A gente também diz o que não vale a pena',
    text: 'Na comparação entre seguradoras, a gente aponta a cobertura que você pagaria sem precisar e a troca de seguradora que não compensa.',
  },
  {
    title: 'Várias seguradoras. Uma corretora só.',
    text: 'O carro numa seguradora, a casa em outra, o seguro da empresa numa terceira: cada um onde faz mais sentido. A Pulso lê, acompanha e revisa todos juntos: o que falta, o que se repete e o que não serve mais.',
  },
  {
    title: 'A gente responde pelo que recomenda',
    text: 'Uma dúvida, uma mudança ou um problema com o seguro: a gente não resolve nada pela metade. O seu problema vira nosso até o fim.',
  },
];

export const passos = [
  'Você conta o seu momento ou o da sua empresa',
  'Você vê as opções lado a lado, e a gente mostra o que faz mais sentido pra você',
  'Você decide e contrata, online ou pelo WhatsApp',
];

// Depoimentos de exemplo: substituir pelos reais
export const depoimentos = [
  { quote: 'Achei que trocar de seguradora ia sair mais barato. A Pulso me mostrou que a cobertura que eu ia perder custava mais caro do que a diferença.', initials: 'MC', name: 'Nome do cliente', meta: 'Seguro Auto' },
  { biz: true, quote: 'Quando a empresa cresceu, revisaram o plano de saúde e o seguro do escritório juntos. Saímos com menos sobreposição e um contato só para resolver tudo.', initials: 'EM', name: 'Nome da empresa', meta: 'Plano de Saúde Empresarial' },
  { quote: 'Na hora do sinistro eu não sabia nem por onde começar. Me orientaram em cada passo, até o problema estar resolvido.', initials: 'LR', name: 'Nome do cliente', meta: 'Seguro Residencial' },
  { biz: true, quote: 'Explicaram o RC Profissional sem enrolação: o que cobre, o que não cobre e por que fazia sentido para o nosso tipo de projeto.', initials: 'ST', name: 'Nome da empresa', meta: 'Seguro RC Profissional E&O' },
  { quote: 'Na renovação, em vez de só renovar, revisaram tudo comigo. Ajustei a cobertura para a minha rotina nova.', initials: 'AP', name: 'Nome do cliente', meta: 'Seguro Moto' },
];

export const atendimento = [
  { icon: 'a-cotacao', title: 'Na cotação:', text: 'o preço é só o começo. A gente entende o seu caso, mostra o que está por trás de cada opção e recomenda a que faz sentido para você.' },
  { icon: 'a-uso', title: 'Na hora de usar o seguro:', text: 'você avisa a seguradora, e a gente orienta e acompanha cada passo com você.' },
  { icon: 'a-renov', title: 'Na renovação:', text: 'a gente revisa o seguro com você, em vez de só renovar no automático.' },
];

// Regra: os 3 artigos mais acessados do blog (títulos de exemplo)
export const posts = [
  { img: blogAuto, tag: 'Categoria', title: 'O que olhar antes de contratar o seguro do carro', href: '#' },
  { img: blogCasa, tag: 'Categoria', title: 'Mudou de casa? Quando vale rever o seguro residencial', href: '#' },
  { img: blogUso, tag: 'Categoria', title: 'O que fazer na hora de usar o seguro, passo a passo', href: '#' },
];

export const redes = ['Instagram', 'LinkedIn', 'YouTube', 'Facebook'];

export const legal =
  'Pulso Corretora de Seguros e Serviços de Internet Ltda. · CNPJ 11.862.220/0001-40 · Registro SUSEP nº 202037915 · R. Dr. Renato Paes de Barros, 750, conjunto 111, Itaim Bibi, São Paulo, SP, 04530-001';
