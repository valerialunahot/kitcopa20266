export const CHECKOUT_URL = 'https://pay.wiapy.com/6a2b74aeb0e9a3c124e3a6f4'
export const KIT_IMG = 'https://i.imgur.com/v6VVpSd.png'
export const PRICE = 'R$14,90'
export const PRICE_OLD = 'R$39,90'
export const PRICE_VALUE = 14.90

export const GALLERY = [
  'KXOi2wV','jROAGkJ','nMmkopK','IrMB8OH','OgjagvM','h6HQ8hQ','vxk6sbZ','v6VVpSd',
  'epPiLGZ','Fwdl5lp','t0x8SgV','P0CYAX6','cc1t0Je','Jr57P0D','Qq7JgDN',
].map((id) => `https://i.imgur.com/${id}.png`)

export const HERO_BENEFITS = [
  '12 moldes prontos: convite, topo de bolo, centro de mesa, sacolinha, bandeirola, caixinhas e mais',
  'Arquivos em PDF, PNG e STUDIO, prontos para imprimir',
  'Monta só com tesoura, estilete e papel, sem máquina de corte',
  'Vem com fotos para divulgação e dicas de impressão',
  'Acesso imediato no seu e-mail assim que o pagamento cai',
]

export const ITEMS = [
  'Convite da festa','Topo de bolo','Centro de mesa','Sacolinha surpresa',
  'Bandeirola (varal de bandeirinhas)','Cenário / painel de mesa','Caixa redonda de acetato',
  'Maletinha completa','Caixa compridinha','Caixa voltinha','Caixa de leite decorada','Porta caneca (rótulo)',
]

export const BONUSES = [
  { tag: 'BÔNUS 01', old: 'R$19,90', title: 'Álbum de Figurinhas da Copa 2026 para imprimir',
    desc: 'Mais um produto pra você imprimir e vender junto, ou entregar de brinde e encantar a cliente.' },
  { tag: 'BÔNUS 02', old: 'R$14,90', title: 'Livrinhos de Colorir da Copa para imprimir',
    desc: 'Item infantil pronto pra agregar valor no seu kit ou vender separado.' },
  { tag: 'BÔNUS 03', old: 'R$19,90', title: 'Tabela de Jogos + Cartela de Bolão da Copa 2026',
    desc: 'A família inteira preenche os palpites. Mais um molde pronto pra você vender durante toda a Copa.' },
]

export const DIFFERENTIALS = [
  { icon: '🖨️', title: 'Tudo pronto para imprimir', desc: 'Você não desenha nada. Baixa, imprime e já começa a montar.', border: 'border-verde' },
  { icon: '✂️', title: 'Só tesoura, estilete e papel', desc: 'Monta em minutos, sem máquina de corte e sem equipamento caro.', border: 'border-amarelo' },
  { icon: '💰', title: 'Imprime e vende sem limite', desc: 'Uma compra, lucro ilimitado durante a Copa inteira.', border: 'border-azul' },
  { icon: '📸', title: 'Vem com fotos e dicas', desc: 'Fotos prontas pra divulgar e dicas de impressão pra acertar de primeira.', border: 'border-verde' },
]

export const OFFER_INCLUDES = [
  '12 moldes completos (PDF, PNG e STUDIO)',
  'Fotos para divulgação e dicas de impressão',
  'Bônus 01: Álbum de Figurinhas da Copa 2026',
  'Bônus 02: Livrinhos de Colorir da Copa',
  'Bônus 03: Tabela de Jogos + Bolão da Copa',
  'Acesso imediato no e-mail',
  'Garantia de 7 dias',
]

export const FAQ = [
  ['Vou receber algo pelos Correios?', 'Não. São arquivos digitais, você baixa e imprime onde quiser.'],
  ['Preciso saber mexer em programa de design?', 'Não. Os moldes vêm prontos, é só imprimir, recortar e montar.'],
  ['Em quais formatos vem?', 'PDF, PNG e STUDIO. Abre em casa, na gráfica e em máquinas de corte como a Silhouette.'],
  ['Preciso de máquina de corte?', 'Não. Monta com tesoura, estilete e papel. Se tiver máquina, melhor ainda.'],
  ['Posso vender os kits que eu montar?', 'Sim. Imprime e vende quantas vezes quiser.'],
  ['Quando recebo o acesso?', 'Na hora, no seu e-mail, assim que o pagamento é aprovado.'],
]

export const TESTIMONIALS = [
  { name: 'Tatiane Rocha', av: 'T', img: 'https://i.imgur.com/KXOi2wV.png',
    msgs: [
      { side: 'in', t: 'Julieta, amei demais!! Já montei 3 kits pra vender essa semana, com a Copa todo mundo tá querendo decoração 🙌', time: '09:14' },
      { side: 'img', time: '09:14' },
      { side: 'in', t: 'Recuperei o que paguei logo na primeira venda 😍', time: '09:15' },
      { side: 'out', t: 'Isso, Tati! É pra isso mesmo 💛', time: '09:16' },
    ] },
  { name: 'Camila Andrade', av: 'C', img: 'https://i.imgur.com/jROAGkJ.png',
    msgs: [
      { side: 'in', t: 'Imprimi tudo na minha gráfica e montei em casa, só com tesoura e estilete. Ficou um arraso 😍', time: '15:40' },
      { side: 'img', time: '15:40' },
      { side: 'in', t: 'O topo de bolo então, perfeito ❤️', time: '15:41' },
      { side: 'out', t: 'Aaah que delícia, Camila!! Já tô vendo aqui, tá lindo 🥰', time: '15:43' },
    ] },
  { name: 'Priscila Lima', av: 'P', img: 'https://i.imgur.com/nMmkopK.png',
    msgs: [
      { side: 'in', t: 'Achei que ia ser difícil de montar mas é só imprimir, recortar e dobrar 🙏', time: '20:02' },
      { side: 'in', t: 'As fotos de divulgação que vêm junto me ajudaram demais a postar, já fechei 4 encomendas', time: '20:03' },
      { side: 'img', time: '20:03' },
      { side: 'out', t: 'Que maravilha, Pri 👏 bora vender essa Copa inteira!', time: '20:05' },
    ] },
  { name: 'Vanessa Souza', av: 'V', img: 'https://i.imgur.com/IrMB8OH.png',
    msgs: [
      { side: 'in', t: 'Comprei achando que era só PDF e veio em STUDIO também, abri direto na minha Silhouette 😂', time: '11:27' },
      { side: 'img', time: '11:27' },
      { side: 'in', t: 'Melhor compra que fiz pra essa Copa, recomendo demais!', time: '11:28' },
      { side: 'out', t: 'Obrigada por compartilhar, Vanessa 🥹💛', time: '11:30' },
    ] },
]
