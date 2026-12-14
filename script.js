const timeline = [
  {year:'1963', title:'O começo de tudo', text:'A Associação Esportiva Água Vermelha é fundada em 31 de dezembro, em Calmon Viana.', url:'https://historiadofutebol.com/blog/?p=32888'},
  {year:'1979', title:'Reconhecimento em Poá', text:'A associação recebe declaração municipal de utilidade pública.', url:'https://www.legislacaodigital.com.br/?Ano=1979&AnoFinal=&CidadeId=138&ClassificacaoId=0&Ordernacao=NumeroAnoCrescente&Pagina=1&Pesquisa=Simples'},
  {year:'2009', title:'A bola continua rolando', text:'O clube participa de competições regionais e a reinauguração do campo é anunciada.', url:'https://sidneycalil-cidao.blogspot.com/2009/09/'},
  {year:'2010', title:'Festival de aniversário', text:'Um festival com 13 equipes de veteranos foi anunciado para setembro daquele ano.', url:'https://sidneycalil-cidao.blogspot.com/2010/09/'},
  {year:'2012', title:'Um campo para o futuro', text:'O campo faz parte de um projeto de transformação em complexo esportivo, com gramado sintético.', url:'https://terezinhaferreiradonascimento.blogspot.com/2012/'},
  {year:'2016', title:'Finalistas na Copa Poá', text:'O clube aparece entre os finalistas premiados na categoria Veterano da Copa Poá de Futebol 2015.', url:'https://portalnews.com.br/esportes/2016/03/futebol-integra-programacao-de-aniversario-de-67-anos-de-poa'},
  {year:'2017', article:'memoria-museu-2017', title:'Memória preservada', text:'O Museu do Futebol digitaliza 47 registros históricos e grava uma entrevista sobre o clube.', url:'https://idbr.org.br/wp-content/uploads/2017/10/TRI3_MDF.pdf#page=27'},
  {year:'2024', article:'titulo-50tao-2024', title:'O grito de campeão', text:'O Água Vermelha vence o Palmeiras B por 1 a 0 e conquista a Série B do 50tão.', url:'https://www.diariodesuzano.com.br/esportes/2024/12/02/finais-de-campeonatos-do-futebol-amador-movimentam-suzanao-no-fim-de-semana.html'},
  {year:'2025', article:'livro-varzea-2025', title:'O clube na memória da cidade', text:'O Água Vermelha é citado em uma obra dedicada à memória do futebol de várzea de Poá.', url:'https://novosaopaulo.com.br/n1/livro-e-mais-que-futebol-jardim-pinheiro-futebol-clube-sera-lancado-em-poa-com-sarau-cultural/'},
  {year:'2026', article:'campo-revitalizado-2026', title:'Cuidar do nosso lugar', text:'A Prefeitura anuncia melhorias no Complexo Esportivo Renato Barbieri, em Calmon Viana.', url:'https://poa.sp.gov.br/campo-do-agua-vermelha-passa-por-revitalizacao-com-melhorias-estruturais-acessibilidade-e-sinalizacao-viaria/'}
];
const news = [
  {date:'15 ABR 2026', category:'ARENA', title:'Campo do Água Vermelha recebe revitalização', url:'https://poa.sp.gov.br/campo-do-agua-vermelha-passa-por-revitalizacao-com-melhorias-estruturais-acessibilidade-e-sinalizacao-viaria/'},
  {date:'DEZ 2025', category:'MEMÓRIA', title:'Água Vermelha é retratado em livro sobre a várzea', url:'https://novosaopaulo.com.br/n1/livro-e-mais-que-futebol-jardim-pinheiro-futebol-clube-sera-lancado-em-poa-com-sarau-cultural/'},
  {date:'JAN 2025', category:'ARENA', title:'Representantes acompanham vistoria no complexo', url:'https://portalnews.com.br/cidades/2025/01/secretarios-de-esportes-e-obras-vistoriam-campo-do-agua-vermelha-em-calmon-viana'},
  {date:'02 DEZ 2024', category:'CONQUISTAS', title:'Título regional na Série B do 50tão', url:'https://www.diariodesuzano.com.br/esportes/2024/12/02/finais-de-campeonatos-do-futebol-amador-movimentam-suzanao-no-fim-de-semana.html'}
];
const partners = [
  { name: 'Autoescola Poyatos', logo: 'poyatos' },
  { name: 'Padaria e Restaurante do Mineiro', logo: 'mineiro' },
  { name: 'J.M Lima Educação', logo: 'jm-lima' },
  { name: 'Usina Costa Mix', logo: 'costa-mix' },
  { name: 'Point M.D Beira Mar', logo: 'point-beira-mar' },
  { name: 'Pastéis Miyashiro', logo: 'miyashiro' },
  { name: 'Espetinho do China', logo: 'espetinho-china' },
  { name: 'MFQ Respiradores Descartáveis', logo: 'https://mfqrespiradores.com.br/wp-content/uploads/2025/09/cropped-logo-LALA-MFQ-200x150.png' },
  { name: 'Word Fiber', logo: 'word-fiber' },
  { name: 'Adega do Chef', logo: 'adega-chef' },
  { name: 'Vista Informática', logo: 'https://www.vistainformatica.com.br/img/logo-vista-informatica.webp' },
  { name: 'Mireva Design & Sistemas', logo: 'mireva' }
];
if (document.querySelector('#timeline')) document.querySelector('#timeline').innerHTML = timeline.map(item => `<article class="timeline-event"><span class="timeline-year">${item.year}</span><div class="timeline-dot" aria-hidden="true"></div><div class="timeline-card"><span>MEMÓRIA DO CLUBE</span><h3>${item.title}</h3><p>${item.text}</p><a href="${item.article ? `artigo.html?id=${item.article}` : item.url}" ${item.article ? '' : 'target="_blank" rel="noopener noreferrer"'}>${item.article ? 'LER ARTIGO' : 'CONSULTAR FONTE'} ↗</a></div></article>`).join('');
if (document.querySelector('#news-list')) document.querySelector('#news-list').innerHTML = news.map(item => `<a href="${item.url}" target="_blank" rel="noopener noreferrer"><time>${item.date}</time><span>${item.category}</span><h3>${item.title}</h3><b aria-hidden="true">↗</b></a>`).join('');
if (document.querySelector('#partner-grid')) document.querySelector('#partner-grid').innerHTML = partners.map(partner => `<div class="partner-grid-item">${partner.logo ? `<img src="${partner.logo.startsWith('https://') ? partner.logo : partner.logo === 'mireva' ? 'assets/parceiros/mireva.png' : `assets/parceiros/${partner.logo}-recriado.png`}" alt="" loading="lazy">` : ''}<span>${partner.name}</span></div>`).join('');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }));
const carouselTrack = document.querySelector('#partner-carousel-track');
if (carouselTrack) {
  const slides = partners.map(partner => `<div class="partner-carousel-item">${partner.logo ? `<img src="${partner.logo.startsWith('https://') ? partner.logo : partner.logo === 'mireva' ? 'assets/parceiros/mireva.png' : `assets/parceiros/${partner.logo}-recriado.png`}" alt="${partner.name}" loading="lazy">` : ''}${partner.logo ? '' : `<span>${partner.name}</span>`}</div>`).join('');
  carouselTrack.innerHTML = `<div class="partner-carousel-group">${slides}</div><div class="partner-carousel-group" aria-hidden="true">${slides}</div>`;
}

const victoryTrack = document.querySelector('#victory-track');
if (victoryTrack) {
  const slides = [...victoryTrack.querySelectorAll('.victory-slide')];
  const moveSlide = direction => {
    const left = victoryTrack.getBoundingClientRect().left;
    const closest = slides.reduce((best, slide, index) => Math.abs(slide.getBoundingClientRect().left - left) < Math.abs(slides[best].getBoundingClientRect().left - left) ? index : best, 0);
    const target = slides[Math.max(0, Math.min(slides.length - 1, closest + direction))];
    victoryTrack.scrollTo({left: victoryTrack.scrollLeft + target.getBoundingClientRect().left - left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  };
  document.querySelector('[data-victory-prev]').addEventListener('click', () => moveSlide(-1));
  document.querySelector('[data-victory-next]').addEventListener('click', () => moveSlide(1));
}

const timelineStory = document.querySelector('.timeline-story');
if (timelineStory) {
  const track = timelineStory.querySelector('.timeline-events');
  const viewport = timelineStory.querySelector('.timeline-window');
  const motion = matchMedia('(min-width: 701px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)');
  let queued = false;
  const updateTimeline = () => {
    queued = false;
    if (!motion.matches) { track.style.transform = ''; return; }
    const range = Math.max(1, timelineStory.offsetHeight - window.innerHeight);
    const progress = Math.max(0, Math.min(1, -timelineStory.getBoundingClientRect().top / range));
    const distance = Math.max(0, track.offsetHeight - viewport.clientHeight);
    track.style.transform = `translateY(${-progress * distance}px)`;
  };
  const scheduleTimeline = () => { if (!queued) { queued = true; requestAnimationFrame(updateTimeline); } };
  window.addEventListener('scroll', scheduleTimeline, {passive:true});
  window.addEventListener('resize', scheduleTimeline);
  motion.addEventListener('change', scheduleTimeline);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleTimeline);
    observer.observe(viewport);
    observer.observe(track);
  }
  if (document.fonts) document.fonts.ready.then(scheduleTimeline);
  track.addEventListener('focusin', event => {
    if (!motion.matches) return;
    const item = event.target.closest('.timeline-event');
    if (!item) return;
    const distance = Math.max(1, track.offsetHeight - viewport.clientHeight);
    const progress = Math.max(0, Math.min(1, (item.offsetTop + item.offsetHeight / 2 - viewport.clientHeight / 2) / distance));
    const top = window.scrollY + timelineStory.getBoundingClientRect().top;
    window.scrollTo({top: top + progress * (timelineStory.offsetHeight - window.innerHeight), behavior:'instant'});
    updateTimeline();
  });
  scheduleTimeline();
}

const homeHeader = document.querySelector('.home-page .site-header');
if (homeHeader) {
  const updateHeader = () => homeHeader.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', updateHeader, {passive:true});
  updateHeader();
}

// Textos editoriais baseados nas fontes indicadas no briefing; não são notícias em tempo real.
const articles = [
  {slug:'campo-revitalizado-2026', date:'15 ABR 2026', category:'ARENA', title:'Campo do Água Vermelha recebe revitalização', intro:'O Complexo Esportivo Renato Barbieri passou por melhorias estruturais em Calmon Viana.', paragraphs:['Em abril de 2026, a Prefeitura de Poá informou a conclusão de serviços de revitalização no espaço conhecido como Campo do Água Vermelha. O complexo é um ponto de encontro para o futebol e a comunidade do bairro.','Segundo a Prefeitura, os trabalhos incluíram melhorias no gramado, pintura, reparos nas traves e grades e instalação de telas de proteção. Também foram realizadas intervenções de acessibilidade e sinalização no entorno.','O espaço recebe atividades promovidas pela Secretaria Municipal de Esportes. Para acompanhar informações sobre jogos do Água Vermelha, consulte o Instagram do clube.'], source:'Prefeitura de Poá', url:'https://poa.sp.gov.br/campo-do-agua-vermelha-passa-por-revitalizacao-com-melhorias-estruturais-acessibilidade-e-sinalizacao-viaria/'},
  {slug:'livro-varzea-2025', date:'DEZ 2025', category:'MEMÓRIA', title:'Água Vermelha é retratado em livro sobre a várzea', intro:'A história do clube aparece em uma obra dedicada à memória do futebol amador de Poá.', paragraphs:['O Água Vermelha está entre as agremiações lembradas em uma obra de Magno Oliveira sobre o futebol de várzea e a memória de Poá. O lançamento foi anunciado para dezembro de 2025.','Ao reunir histórias de times e bairros da cidade, o livro ajuda a registrar a importância dos campos e dos clubes amadores para a vida da comunidade.'], source:'Jornal Novo São Paulo', url:'https://novosaopaulo.com.br/n1/livro-e-mais-que-futebol-jardim-pinheiro-futebol-clube-sera-lancado-em-poa-com-sarau-cultural/'},
  {slug:'vistoria-campo-2025', date:'JAN 2025', category:'ARENA', title:'Representantes acompanham vistoria no complexo', intro:'Uma visita ao Campo do Água Vermelha reuniu representantes do clube e do poder público.', paragraphs:['Em janeiro de 2025, representantes da associação acompanharam uma vistoria no Complexo Esportivo Renato Barbieri, em Calmon Viana, ao lado de integrantes das secretarias municipais de Esportes e Obras.','A visita tratou das condições do espaço e das necessidades de melhoria do campo e de suas instalações, segundo o Portal News.'], source:'Portal News', url:'https://portalnews.com.br/cidades/2025/01/secretarios-de-esportes-e-obras-vistoriam-campo-do-agua-vermelha-em-calmon-viana'},
  {slug:'titulo-50tao-2024', date:'02 DEZ 2024', category:'CONQUISTAS', title:'Água Vermelha conquista a Série B do 50tão', intro:'Na decisão disputada no Suzanão, o clube venceu o Palmeiras B por 1 a 0.', paragraphs:['O Água Vermelha conquistou a Série B do 50tão em uma final disputada no Estádio Municipal Francisco Marques Figueira, o Suzanão, em Suzano. A vitória por 1 a 0 sobre o Palmeiras B garantiu o título à equipe de Poá.','A decisão aconteceu em 1º de dezembro de 2024 e fez parte de um fim de semana com quatro finais do futebol amador no estádio, conforme registro do Diário de Suzano.'], source:'Diário de Suzano', url:'https://www.diariodesuzano.com.br/esportes/2024/12/02/finais-de-campeonatos-do-futebol-amador-movimentam-suzanao-no-fim-de-semana.html'},
  {slug:'memoria-museu-2017', date:'2017', category:'MEMÓRIA', title:'A memória do Água Vermelha no Museu do Futebol', intro:'Fotografias, recortes e uma entrevista ajudam a preservar a história do clube.', paragraphs:['Em maio de 2017, representantes de clubes de Poá participaram de uma iniciativa de registro da memória do futebol amador junto ao Centro de Referência do Futebol Brasileiro, ligado ao Museu do Futebol.','No caso do Água Vermelha, foram digitalizados 47 itens, entre fotografias e recortes de jornal. Também foi gravada uma entrevista com Enivaldo Cardoso de Oliveira, presidente da associação na época.','O relatório do museu registra a iniciativa e identifica o clube com uma variante de seu nome. Os itens individuais não estão reunidos nesta página.'], source:'Museu do Futebol / IDBrasil', url:'https://idbr.org.br/wp-content/uploads/2017/10/TRI3_MDF.pdf#page=27'}
];
const articleExtras = {
  'campo-revitalizado-2026': {
    image: 'https://poa.sp.gov.br/wp-content/uploads/2026/04/Campo-Agua-Vermelha_Calmon-Viana.jpg',
    imageAlt: 'Campo do Água Vermelha em Calmon Viana', imageCredit: 'Prefeitura de Poá',
    paragraphs: [
      'Em abril de 2026, a Prefeitura de Poá informou a conclusão de melhorias no Complexo Esportivo Renato Barbieri, conhecido como Campo do Água Vermelha, em Calmon Viana.',
      'De acordo com a administração municipal, o trabalho incluiu a revitalização do gramado, pintura geral, limpeza e a retirada de postes de iluminação que estavam dentro da área de jogo. As traves, grades e tubos receberam reforços de serralheria, e foram instaladas telas de proteção.',
      'As intervenções também contemplaram o acesso ao complexo: a Prefeitura informou a construção de uma rampa, o rebaixamento de guias e a pintura de sinalização no entorno, incluindo lombadas e faixas de pedestres.',
      'O complexo também recebe atividades organizadas pela Secretaria Municipal de Esportes. Para datas e horários das partidas do Água Vermelha, a referência é o Instagram do clube.'
    ]
  },
  'vistoria-campo-2025': {
    image: 'https://assets.portalnews.com.br/105260/conversions/L6eanHOZONRgDTE3Z0IJLrIW3FBflZ-metaV2hhdHNBcHAgSW1hZ2UgMjAyNS0wMS0wOSBhdCAyMC4zMy4zMS5qcGVn--post-thumbnail.jpg',
    imageAlt: 'Representantes em visita ao Campo do Água Vermelha', imageCredit: 'Divulgação / Portal News',
    paragraphs: [
      'Em 7 de janeiro de 2025, integrantes da direção do Água Vermelha acompanharam uma vistoria no Complexo Esportivo Renato Barbieri, em Calmon Viana. A visita reuniu os secretários municipais de Esportes e de Obras para avaliar as condições do espaço.',
      'Segundo o Portal News, a conversa procurou reunir as necessidades da comunidade e da associação como ponto de partida para um projeto de reforma. A etapa seguinte seria elaborar a proposta e buscar recursos para executá-la.',
      'Entre os pedidos apresentados pela direção estavam a troca do gramado e do gradil, além de reformas nos vestiários, banheiros e arquibancada. Também foram discutidas soluções para o escoamento da água em dias de chuva e opções de lazer na praça atrás do campo.',
      'A reportagem registra propostas e necessidades levantadas naquele momento; ela não afirma que todas as intervenções foram realizadas. Em abril de 2026, a Prefeitura divulgou melhorias concluídas no complexo.'
    ]
  },
  'livro-varzea-2025': {
    paragraphs: [
      'O Água Vermelha aparece entre as agremiações lembradas no livro “É mais que futebol! Jardim Pinheiro Futebol Clube”, de Magno Oliveira, dedicado à memória esportiva e afetiva de Poá.',
      'Segundo o Jornal Novo São Paulo, o livro reúne referências a clubes de várzea da cidade, incluindo Água Vermelha, Vila Varela, São Domingos, São Paulino, Santa Cruz e Velo Club. A publicação também revisita bairros e personagens que fazem parte dessas histórias.',
      'A narrativa mistura lembranças e ficção: nela, o time fictício Jardim Pinheiro Futebol Clube participa de um torneio infantil. Essa história é apresentada como homenagem ao torneio e ao seu criador, Seclerb Vitorino.',
      'O lançamento foi anunciado para 5 de dezembro de 2025, no Espaço Cultural Opereta, em Poá, com um sarau aberto ao público. O projeto recebeu recursos da Lei Paulo Gustavo.'
    ]
  },
  'titulo-50tao-2024': {
    paragraphs: [
      'O Água Vermelha conquistou a Série B do 50tão ao vencer o Palmeiras B por 1 a 0. A decisão foi disputada em 1º de dezembro de 2024 no Estádio Municipal Francisco Marques Figueira, o Suzanão, em Suzano.',
      'A partida integrou um fim de semana com quatro decisões de campeonatos organizados pela Liga Municipal de Futebol de Suzano, entre 30 de novembro e 1º de dezembro, segundo o Diário de Suzano.',
      'No domingo também aconteceu a final da Série A do 50tão, entre Botafogo e Guarani. Já na decisão da Série B, o resultado colocou o time de Poá no lugar mais alto do torneio.',
      'O registro do jornal informa o placar e o contexto das finais. Os autores do gol e outros detalhes da partida não foram identificados na fonte e, por isso, não são atribuídos aqui.'
    ]
  },
  'memoria-museu-2017': {
    paragraphs: [
      'Em 18 de maio de 2017, representantes de clubes de Poá participaram de uma iniciativa de preservação da memória do futebol amador junto ao Centro de Referência do Futebol Brasileiro, ligado ao Museu do Futebol.',
      'O relatório do museu registra que foram digitalizados 47 itens do Água Vermelha, incluindo fotografias e recortes de jornal. Também foi gravada uma entrevista com Enivaldo Cardoso de Oliveira, identificado como presidente do clube naquele momento.',
      'O encontro envolveu outros clubes poaenses e buscou apoiar o registro e a divulgação das histórias ligadas à ocupação dos campos de futebol da cidade.',
      'O relatório utiliza uma variante do nome da associação. Os itens digitalizados são mencionados no documento, mas suas imagens individuais não foram obtidas para esta página.'
    ]
  }
};
articles.forEach(article => Object.assign(article, articleExtras[article.slug] || {}));
const articlesList = document.querySelector('#articles-list');
if (articlesList) articlesList.innerHTML = articles.map(item => `<a class="article-row${item.image ? ' has-image' : ''}" href="artigo.html?id=${item.slug}">${item.image ? `<img class="article-card-image" src="${item.image}" alt="" loading="lazy">` : ''}<span class="article-row-date">${item.date}</span><span class="article-row-category">${item.category}</span><div><h3>${item.title}</h3><p>${item.intro}</p></div><span class="article-row-arrow" aria-hidden="true">↗</span></a>`).join('');
const articleDetail = document.querySelector('#article-detail');
if (articleDetail) {
  const article = articles.find(item => item.slug === new URLSearchParams(location.search).get('id'));
  if (article) {
    document.title = `${article.title} | A.E. Água Vermelha`;
    articleDetail.innerHTML = `<div class="article-hero"><div class="wrap"><div class="page-breadcrumb"><a href="index.html">INÍCIO</a> <span>/</span> <a href="artigos.html">ARTIGOS</a></div><div class="article-meta">${article.category} <span> / </span> ${article.date}</div><h1>${article.title}</h1><p>${article.intro}</p></div></div><div class="wrap article-body">${article.image ? `<figure class="article-figure"><img src="${article.image}" alt="${article.imageAlt}"><figcaption>Foto: ${article.imageCredit}</figcaption></figure>` : ''}<div class="article-content">${article.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}<div class="article-source"><span>FONTE DESTE ARTIGO</span><a href="${article.url}" target="_blank" rel="noopener noreferrer">${article.source} ↗</a></div><a class="text-link" href="artigos.html">← VOLTAR AOS ARTIGOS</a></div></div>`;
  } else {
    articleDetail.innerHTML = '<div class="wrap article-missing"><h1>Artigo não encontrado.</h1><p>Conheça outras histórias do clube no nosso arquivo.</p><a class="button button-red" href="artigos.html">VER ARTIGOS ↗</a></div>';
  }
}
const articleSlugs = ['campo-revitalizado-2026','livro-varzea-2025','vistoria-campo-2025','titulo-50tao-2024'];
document.querySelectorAll('#news-list a').forEach((link, index) => { if (articleSlugs[index]) { link.href = `artigo.html?id=${articleSlugs[index]}`; link.removeAttribute('target'); link.removeAttribute('rel'); } });

// Entradas acontecem uma vez, sem interferir no deslocamento da linha do tempo.
const revealMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
if ('IntersectionObserver' in window && revealMotion.matches) {
  const revealTargets = document.querySelectorAll('.agenda-inner, .club-overview-inner, .victory-heading, .conquest-photo, .victory-track, .section-heading, .path-grid a, .journey-inner, .arena-content, .arena-details-inner, .people-heading, .people-grid article, .archive-callout, .news-list a, .partner-grid-item, .partner-cta, .articles-header, .article-row, .article-content > p, .article-source');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: 0.08, rootMargin: '0px 0px -24px 0px'});
  revealTargets.forEach(element => {
    if (element.getBoundingClientRect().top > window.innerHeight) {
      element.classList.add('scroll-reveal');
      observer.observe(element);
    }
  });
  revealMotion.addEventListener('change', event => {
    if (!event.matches) {
      observer.disconnect();
      document.querySelectorAll('.scroll-reveal').forEach(element => element.classList.add('is-revealed'));
    }
  });
}
