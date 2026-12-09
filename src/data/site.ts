// Conteúdo da home da Pulso Seguros, num lugar só.
import blogAuto from '../assets/img/blog-auto.jpg';
import blogCasa from '../assets/img/blog-casa.jpg';
import blogUso from '../assets/img/blog-uso.jpg';
import fotoHero from '../assets/img/hero.jpg';
import fotoAtendimento from '../assets/img/atendimento.jpg';
import prodAuto from '../assets/img/prod-auto.jpg';
import prodMoto from '../assets/img/prod-moto-v2.jpg';
import prodViagem from '../assets/img/prod-viagem-v2.jpg';
import empSaude from '../assets/img/emp-saude.jpg';
import empEmpresarial from '../assets/img/emp-empresarial.jpg';
import empRc from '../assets/img/emp-rc.jpg';
import prodCelular from '../assets/img/prod-celular.jpg';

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

// Fotos dos cards: PROVISÓRIAS (reaproveitam as fotos que o site já tem).
// Trocar por uma foto própria de cada seguro em src/assets/img/.
export const produtosVoce = [
  { title: 'Auto', q: 'Mudou a rotina do carro?', img: prodAuto, pos: '30% 50%' },
  { title: 'Residencial', q: 'Mudou de casa?', img: blogCasa },
  { title: 'Moto', q: 'Começou a usar a moto todo dia?', img: prodMoto, pos: '44% 50%' },
  { title: 'Celular e Portáteis', q: 'Celular, notebook, câmera: o que sai de casa com você?', img: prodCelular, pos: '58% 50%' },
  { title: 'Viagem', q: 'Vai viajar?', img: prodViagem, pos: '53% 50%' },
];

export const produtosEmpresas = [
  { title: 'Plano de Saúde Empresarial', q: 'Vai oferecer plano de saúde para a equipe?', img: empSaude, pos: '52% 50%' },
  { title: 'Seguro Empresarial', q: 'Abriu a empresa ou mudou de endereço?', img: empEmpresarial, pos: '47% 50%' },
  { title: 'Seguro RC Profissional E&O', q: 'Um cliente pode questionar o seu trabalho?', img: empRc, pos: '44% 50%' },
];

// Seguradoras parceiras: SVGs em public/img/seguradoras (h = altura de exibição para equilibrar o peso visual)
export const seguradoras = [
  { id: 'berkley', name: 'Berkley', h: 46 },
  { id: 'mitsui', name: 'Mitsui Sumitomo Seguros', h: 58 },
  { id: 'pottencial', name: 'Pottencial Seguradora', h: 46 },
];

// Big numbers da seção de números
export const numeros: { icon: string; count: number; prefix?: string; suffix?: string; label: string }[] = [
  { icon: 'n-anos', count: 10, suffix: ' anos', label: 'vendo o que dá certo em seguros' },
  { icon: 'n-seguradoras', count: 30, prefix: '+', label: 'seguradoras para comparar' },
  { icon: 'n-tipos', count: 25, prefix: '+', label: 'tipos de seguro' },
  { icon: 'n-renova', count: 96, suffix: '%', label: 'dos clientes renovam' },
  { icon: 'n-pessoas', count: 28, prefix: '+', suffix: ' mil', label: 'pessoas decidiram com a gente' },
  { icon: 'n-empresas', count: 540, prefix: '+', label: 'empresas decidiram com a gente' },
];

// Diferenciais: ícone do sprite
export const diferenciais = [
  {
    title: 'Momento de vida e rotina mudam o seu seguro',
    icon: 'a-renov',
    text: 'CEP, tamanho da casa, quem dirige, quanto o carro roda: cada detalhe muda o preço e as opções que as seguradoras oferecem. Por isso a gente entende o seu contexto antes de comparar e recomendar.',
  },
  {
    title: 'A gente também diz o que não vale a pena',
    icon: 'd-alert',
    text: 'Na comparação entre seguradoras, a gente aponta a cobertura que você pagaria sem precisar e a troca de seguradora que não compensa.',
  },
  {
    title: 'Várias seguradoras. Uma corretora só.',
    icon: 'n-seguradoras',
    text: 'O carro numa seguradora, a casa em outra, o seguro da empresa numa terceira: cada um onde faz mais sentido. A Pulso lê, acompanha e revisa todos juntos: o que falta, o que se repete e o que não serve mais.',
  },
  {
    title: 'A gente responde pelo que recomenda',
    icon: 'a-uso',
    text: 'Uma dúvida, uma mudança ou um problema com o seguro: a gente não resolve nada pela metade. O seu problema vira nosso até o fim.',
  },
];

export const passos = [
  { title: 'Conte o seu momento', text: 'Você conta o seu momento ou o da sua empresa.' },
  { title: 'Compare lado a lado', text: 'Você vê as opções lado a lado, e a gente mostra o que faz mais sentido pra você.' },
  { title: 'Decida e contrate', text: 'Você decide e contrata, online ou pelo WhatsApp.' },
];

// Depoimentos de exemplo, com nomes fictícios: substituir pelos reais
export const depoimentos = [
  { quote: 'Achei que trocar de seguradora ia sair mais barato. A Pulso me mostrou que a cobertura que eu ia perder custava mais caro do que a diferença.', name: 'Mariana Costa', city: 'São Paulo - SP', product: 'Seguro Auto' },
  { quote: 'Quando a empresa cresceu, revisaram o plano de saúde e o seguro do escritório juntos. Saímos com menos sobreposição e um contato só para resolver tudo.', name: 'Eduardo Martins', city: 'Campinas - SP', product: 'Plano de Saúde Empresarial' },
  { quote: 'Na hora do sinistro eu não sabia nem por onde começar. Me orientaram em cada passo, até o problema estar resolvido.', name: 'Larissa Rocha', city: 'Curitiba - PR', product: 'Seguro Residencial' },
  { quote: 'Explicaram o RC Profissional sem enrolação: o que cobre, o que não cobre e por que fazia sentido para o nosso tipo de projeto.', name: 'Sérgio Tavares', city: 'Belo Horizonte - MG', product: 'Seguro RC Profissional E&O' },
  { quote: 'Na renovação, em vez de só renovar, revisaram tudo comigo. Ajustei a cobertura para a minha rotina nova.', name: 'Ana Paula Ribeiro', city: 'Porto Alegre - RS', product: 'Seguro Moto' },
];

export const iniciais = (nome: string) =>
  nome.split(' ').filter((p) => p.length > 2).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

export const atendimento = [
  { icon: 'a-cotacao', title: 'Na cotação', text: 'O preço é só o começo. A gente entende o seu caso, mostra o que está por trás de cada opção e recomenda a que faz sentido para você.' },
  { icon: 'a-uso', title: 'Na hora de usar o seguro', text: 'Você avisa a seguradora, e a gente orienta e acompanha cada passo com você.' },
  { icon: 'a-renov', title: 'Na renovação', text: 'A gente revisa o seguro com você, em vez de só renovar no automático.' },
];

// Regra: os 3 artigos mais acessados do blog (títulos de exemplo)
export const posts = [
  { img: blogAuto, tag: 'Categoria', title: 'O que olhar antes de contratar o seguro do carro', href: '#' },
  { img: blogCasa, tag: 'Categoria', title: 'Mudou de casa? Quando vale rever o seguro residencial', href: '#' },
  { img: blogUso, tag: 'Categoria', title: 'O que fazer na hora de usar o seguro, passo a passo', href: '#' },
];

export const redes = [
  { name: 'Instagram', icon: 's-instagram', href: '#' },
  { name: 'LinkedIn', icon: 's-linkedin', href: '#' },
  { name: 'YouTube', icon: 's-youtube', href: '#' },
  { name: 'Facebook', icon: 's-facebook', href: '#' },
];

export const legal =
  'Pulso Corretora de Seguros e Serviços de Internet Ltda. · CNPJ 11.862.220/0001-40 · Registro SUSEP nº 202037915 · R. Dr. Renato Paes de Barros, 750, conjunto 111, Itaim Bibi, São Paulo, SP, 04530-001';
