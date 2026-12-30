(() => {
const K = window.KIT, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const cel = matchMedia('(max-width:760px)'), calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const parte = (p, a, b) => lim((p - a) / (b - a)), suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const mil = n => n.toLocaleString('pt-BR');
const root = document.documentElement;

/* ---------- conteúdo ---------- */
const zap = `https://wa.me/${K.whatsapp.numero}?text=${encodeURIComponent(K.whatsapp.mensagem)}`;
$$('[data-zap]').forEach(a => { a.href = zap; a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-presskit]').forEach(a => a.href = K.presskit);
$('[data-fita]').innerHTML = '<i></i>'.repeat(16);
const clipe = (src, capa) => `<video muted loop playsinline preload="none" poster="${capa}" data-src="${src}"></video>`;
$$('.filme').forEach(f => { const n = f.dataset.filme + (cel.matches ? 'm' : 'd'); f.innerHTML = clipe(`assets/videos/f${n}.mp4`, `assets/videos/f${n}.webp`); });
const barra = (el, n) => { el.innerHTML = '<b></b>' + '<i></i>'.repeat(n); const b = $('b', el), is = $$('i', el); let ant = ''; return (vs, txt) => { is.forEach((x, i) => x.style.setProperty('--v', vs[i] ?? 0)); if (txt !== ant) b.textContent = ant = txt; }; };
$('#trilho').innerHTML = Array.from({ length: K.drops }, (_, i) => `<button class="drop" data-abre="${i + 1}" aria-label="Assistir Drop 0${i + 1} com som">${clipe(`assets/videos/p${i + 1}.mp4`, `assets/videos/p${i + 1}.webp`)}<span>Drop 0${i + 1}</span></button>`).join('');
$('#ms-titulo').innerHTML = K.faixas.map(f => `<h2 style="font-stretch:${f.largura}%" aria-label="${f.nome}">${f.linhas.map(l => `<span>${l}</span>`).join(' ')}</h2>`).join('');
$('#ms-trilho').innerHTML = K.faixas.map((f, i) => `<button data-musica="${i}" aria-label="Ir para ${f.nome}"><img src="${f.capa}" alt="Capa de ${f.nome}" width="640" height="640"></button>`).join('');
$('#ms-info').innerHTML = K.faixas.map(f => `<article><p>${f.artistas}</p><p class="ms-plays"><b data-plays="${f.plays}">${mil(f.plays)}+</b>streams no Spotify</p><div class="botoes"><button class="bt" data-ouvir="${f.id}">Ouvir aqui</button><a class="bt bt-linha" href="https://open.spotify.com/track/${f.id}" target="_blank" rel="noopener">Spotify ↗</a></div></article>`).join('');
$('#lista').innerHTML = K.publicos.map(([n, c, q]) => `<li data-cidade="${c}"><h3>${n}</h3><p>${c}</p><b data-conta="${q}">${q}K+</b></li>`).join('');
$('#moldura').innerHTML = K.galeria.map(g => `<img src="assets/fotos/${g.foto}.webp" alt="Foto de divulgação de Josue Marques" style="object-position:${g.pos}" loading="lazy">`).join('');
$('#paineis').innerHTML = K.redes.map((r, i) => `<a class="rede" href="${r.url}" target="_blank" rel="noopener" aria-label="${r.nome}: ${r.arroba}"><span class="rede-foto"><img src="assets/fotos/rede-${i + 1}.webp" alt="" width="300" height="349" loading="lazy"></span><h3>${r.nome}</h3><p>${r.arroba} ↗</p></a>`).join('');
$('#mini').innerHTML = Array.from({ length: 6 }, (_, i) => `<img src="assets/mini/${i + 1}.webp" alt="" width="400" height="500">`).join('');
/* frase: espessura, largura da letra, altura na tela (%), lado de onde vem, quanto ocupa da tela no computador e no celular */
const FRASE = [['Mas esse é o', 500, 62, 73, 1, .84, .92], ['Josue Marques', 900, 125, 78, -1, .94, .9], ['car<i>**</i>ho', 900, 62, 70, 1, .86, .92], ['só lança as', 500, 62, 73, -1, .84, .92], ['braba!', 900, 125, 50, 1, .94, .92]];
$$('.fr-texto').forEach(c => c.innerHTML = FRASE.map(([t, p, l, a], i) => `<div class="fr-linha" style="top:${a}%;font-weight:${p};font-stretch:${l}%">${`<span>${i === 1 ? 'Josue <br>Marques' : t}</span>`.repeat(4)}</div>`).join(''));
$('#rodape-redes').innerHTML = K.redes.map(r => `<a href="${r.url}" target="_blank" rel="noopener">${r.nome}</a>`).join('');
$$('[data-sobe]').forEach(e => e.innerHTML = `<span>${e.innerHTML}</span>`);

/* ---------- medidas ---------- */
const blocos = [...$('#main').children]; let H = innerHeight, W = innerWidth;
function caber(el, larg) { // ajusta o corpo da letra à largura
  el.style.fontSize = '100px'; const d = el.style.display; el.style.display = 'inline-block'; el.style.width = 'auto'; const w = el.offsetWidth; el.style.display = d; el.style.width = ''; el.style.fontSize = Math.floor(100 * larg / w * 10) / 10 + 'px'; }
function medir() {
  H = innerHeight; W = root.clientWidth; const m = parseFloat(getComputedStyle($('.topo-e')).paddingLeft), util = W - 2 * m;
  $$('[data-ajusta]').forEach(e => { const n = $('[data-conta]', e), v = n.textContent; n.textContent = n.dataset.conta; e.style.display = 'inline-block'; caber(e, util * .995); n.textContent = v; });
  linhas.forEach(c => c.forEach((l, i) => { const e = l[0].parentNode; e.style.fontSize = '100px'; e.style.fontSize = 100 * W * FRASE[i][cel.matches ? 6 : 5] / l[0].offsetWidth + 'px'; }));
  medeMusicas(util);
  let y = 0;
  blocos.forEach(b => { b._t = y; b.dataset.t = y; b._h = b.offsetHeight; y += b._h; });
  medeNums(); mapaMede(); bayerMede();
}

/* ---------- cenas presas à rolagem ---------- */
const hero = $('#inicio'), filmes = $$('.filme'), palco = $('.palco'), linhas = $$('.fr-texto').map(c => $$('.fr-linha', c).map(l => $$('span', l))), mold = $('#moldura'), fotos = $$('img', mold);
const bVivo = barra($('#prog-vivo'), 3), bDrops = barra($('#prog-drops'), 1);
let glOk = false;
const titulos = $$('#ms-titulo h2'), capas = $$('#ms-trilho button'), infos = $$('#ms-info article'), ms = {}; let msAtual = -1;
function medeMusicas(util) {
  const t = $('#ms-titulo'), tr = $('#ms-trilho'), c = cel.matches; ms.h = t.clientHeight; ms.A = Math.min(tr.clientHeight * .98, W * (c ? .7 : W < H ? .6 : .36)); ms.B = ms.A * (c ? .62 : .58); ms.vao = c ? 14 : W * .016;
  capas.forEach(b => b.style.width = b.style.height = ms.A + 'px');
  titulos.forEach((h, i) => { const n = K.faixas[i].linhas.length, sp = $$('span', h); h.style.flexDirection = c ? 'column' : 'row'; h.style.gap = c ? 0 : '.24em'; h.style.fontStretch = c ? '112%' : K.faixas[i].largura + '%'; h.style.fontSize = '100px'; const w = c ? Math.max(...sp.map(x => x.offsetWidth)) : sp.reduce((a, x) => a + x.offsetWidth, 0) + 24 * (n - 1); h.style.fontSize = Math.min(100 * util * .97 / w, ms.h * (c ? .9 / n : .74)) + 'px'; });
  msAtual = -1;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-musica]'); if (!b) return; const s = $('#faixas'), i = +b.dataset.musica; scrollTo({ top: s._t + i / (capas.length - 1) / 1.04 * (s._h - H), behavior: calmo ? 'auto' : 'smooth' }); });
const caixa = (e, l, t, w, h) => { const s = e.style; s.left = l + 'px'; s.top = t + 'px'; s.width = w + 'px'; s.height = h + 'px'; };
let filmeAtual = 0, aberto = false, fraseEm = -1, batida = -9999, galNeg = null;
const cenas = {
  aovivo(p) { // três vídeos em tela cheia, um por cima do outro
    const c = cel.matches, f = filmes[0]; caixa(f, 0, 0, W, H); f.style.zIndex = 2;
    const k2 = suave(parte(p, .26, .44)), k3 = suave(parte(p, .64, .82)), f2 = filmes[1], f3 = filmes[2];
    caixa(f2, 0, 0, W, H); f2.style.zIndex = 4; const a = k2 * 130; f2.style.clipPath = `polygon(0 0,${a}% 0,${a - 30}% 100%,0 100%)`;
    const w3 = mix(c ? W * .5 : W * .24, W, k3), h3 = mix(c ? W * .8 : W * .3, H, k3), ap = suave(parte(p, .57, .65));
    caixa(f3, (W - w3) / 2, (H - h3) / 2, w3, h3); f3.style.zIndex = 5; f3.style.clipPath = `inset(${(1 - ap) * 100}% 0 0 0)`; f3.style.visibility = ap ? 'visible' : 'hidden';
    filmeAtual = k3 > .5 ? 2 : k2 > .5 ? 1 : 0;
    filmes.forEach((f, i) => f._quer = i === 0 ? k2 < 1 : i === 1 ? k2 > 0 && k3 < 1 : ap > 0);
    bVivo([parte(p, 0, .35), parte(p, .35, .73), parte(p, .73, 1)], `0${filmeAtual + 1}/03`);
  },
  faixas(p) { // a rolagem anda no trilho de capas; título, links e ano acompanham a capa do centro
    const n = capas.length, q = lim(p * 1.04) * (n - 1), i = Math.min(n - 2, Math.floor(q)), pos = i + suave(parte(q - i, .22, .78)), at = Math.round(pos);
    const { A, B, vao } = ms, larg = j => mix(B, A, lim(1 - Math.abs(pos - j))); let x = 0; const xs = capas.map((_, j) => { if (j) x += larg(j - 1) / 2 + vao + larg(j) / 2; return x; }), c = Math.floor(pos), cx = mix(xs[c], xs[Math.min(n - 1, c + 1)], pos - c);
    capas.forEach((b, j) => { b.style.transform = `translate(-50%,-50%) translateX(${xs[j] - cx}px) scale(${larg(j) / A})`; b.style.setProperty('--a', lim(1 - Math.abs(pos - j))); });
    titulos.forEach((t, j) => { const d = j - pos; t.style.visibility = Math.abs(d) < .98 ? 'visible' : 'hidden'; t.style.transform = `translateZ(${-ms.h / 2}px) rotateX(${-d * 90}deg) translateZ(${ms.h / 2}px)`; t.style.opacity = 1 - Math.abs(d) * .7; });
    if (at !== msAtual) { msAtual = at; infos.forEach((e, j) => e.classList.toggle('on', j === at)); if (p > 0) revela(capas[at]);
      const b = $('[data-plays]', infos[at]); if (p > 0 && !b._ok) { b._ok = 1; contar(b, +b.dataset.plays, x => mil(Math.round(x)) + '+'); } }
  },
  frase(p) { // cada pedaço atravessa a tela por cima do vídeo: entra rápido, segura no centro e sai rápido
    if (calmo) return linhas.forEach(c => c.forEach((l, i) => { const e = l[0].parentNode; e.style.visibility = 'visible'; e.style.top = [18, 31, 51, 70, 86][i] + '%'; e.style.scale = .72; l.forEach((x, k) => x.style.visibility = k ? 'hidden' : ''); }));
    const n = FRASE.length, s = p * (n - .28), eco = [0, .05, .1, .16];
    for (let i = 0; i < n; i++) { const u = s - i + .22, fim = i === n - 1, ve = u > 0 && (u < 1.22 || fim), d = FRASE[i][4];
      const pos = v => { v = lim(v, 0, 1.22); return v < .3 ? Math.pow(1 - v / .3, 3) * 125 + 4 : v < .92 || fim ? 4 - Math.min(8, (v - .3) / .62 * 8) : -4 - Math.pow((v - .92) / .3, 2.2) * 135; };
      linhas.forEach(c => c[i].forEach((e, k) => { if (e._ve !== ve) { e._ve = ve; e.parentNode.style.visibility = ve ? 'visible' : 'hidden'; } if (!ve) return;
        const x = pos(u - eco[k]) * d * (fim ? lim(1 - (u - .3) / .3) : 1), vel = (pos(u) - pos(u - .03)) * d, lin = fim ? parte(u, .62, .98) * [-.5, .5, -1.5, 1.5][k] : 0;
        e.style.transform = `translate(calc(-50% + ${x.toFixed(2)}vw),calc(-50% + ${(lin * .8).toFixed(3)}em)) skewX(${lim(vel * .5, -24, 24).toFixed(1)}deg)`; e.style.opacity = k && !lin ? [1, .34, .18, .09][k] : 1; }));
      if (u > .24 && u < .9 && fraseEm !== i) { fraseEm = i; if (p > 0) batida = performance.now(); } }
  },
  galeria(p) { // cada foto chega em negativo e se revela com a rolagem
    const n = fotos.length, q = p * (n - 1) * 1.06, i = Math.min(n - 1, Math.floor(q)), t = i === n - 1 ? 0 : suave(parte(q - i, .35, 1));
    const tam = j => { const rz = K.galeria[Math.min(j, n - 1)].razao, r = cel.matches ? Math.min(rz, .8) : rz, mh = H * (cel.matches ? .62 : .74), mw = W * (cel.matches ? .67 : .6), h = Math.min(mh, mw / r); return [h * r, h]; };
    const a = tam(i), b = tam(i + 1); mold.style.width = mix(a[0], b[0], t) + 'px'; mold.style.height = mix(a[1], b[1], t) + 'px';
    fotos.forEach((f, j) => { f.style.visibility = j === i || (j === i + 1 && t > 0) ? 'visible' : 'hidden'; f.style.zIndex = j;
      if (j === i + 1) { const v = t * 135; f.style.clipPath = `polygon(0 0,${v}% 0,${v - 35}% 100%,0 100%)`; } else f.style.clipPath = 'none'; f.style.transform = j === i ? `scale(${1 + t * .06})` : 'none'; });
    const nj = t > 0 ? i + 1 : i, r = q - i, ng = galNeg; if (ng) { ng.im = fotos[nj]; ng.modo = nj % 2 ? 0 : 1; ng.p = t > 0 ? 0 : i === n - 1 ? parte(q - i, 0, .06) : parte(r, 0, .3); ng.manual = ng.p < 1; ng.cv.style.clipPath = t > 0 ? fotos[nj].style.clipPath : 'none'; ng.cv.style.zIndex = 20; }
    $('#galeria').style.setProperty('--gx', mix(cel.matches ? 2 : 12, cel.matches ? -190 : -105, p));
  }
};
/* ---------- números: as fotos andam em ritmos diferentes e, onde passam, o texto aparece invertido ---------- */
const nums = $('#numeros'), nTxt = $('.num-txt'), nFotos = $$('.nf').map(f => { const c = nTxt.cloneNode(true); c.className = 'num-txt num-esp'; c.setAttribute('aria-hidden', 'true'); $$('[data-sobe],[data-ajusta]', c).forEach(e => { e.removeAttribute('data-ajusta'); }); $$('[data-conta]', c).forEach(e => { e.className = 'esp'; e.dataset.esp = e.dataset.conta; e.removeAttribute('data-conta'); }); f.append(c); return { f, c, v: +f.dataset.anda }; });
function medeNums() { const g = $('.num-grande', nTxt).style.fontSize; nFotos.forEach(o => { $('.num-grande', o.c).style.fontSize = g; o.c.style.width = W + 'px'; o.x = o.f.offsetLeft; o.y = o.f.offsetTop; }); andaNums(); }
function andaNums() { const q = calmo ? 0 : y + H / 2 - nums._t - nums._h / 2; nFotos.forEach(o => { const d = Math.round(q * o.v * (cel.matches ? .5 : 1)); o.f.style.transform = `translateY(${d}px)`; o.c.style.transform = `translate(${-o.x}px,${-o.y - d}px)`; }); }
let alvo = scrollY, y = scrollY; const topo = $('#topo'), booking = $('#booking');
function pintar() {
  hero.style.setProperty('--p', lim(y / H)); hero.style.visibility = y > H * 1.02 ? 'hidden' : 'visible';
  for (const id in cenas) { const b = document.getElementById(id); if (y > b._t - H && y < b._t + b._h) cenas[id](lim((y - b._t) / (b._h - H))); }
  if (y > nums._t - H && y < nums._t + nums._h) andaNums();
}
function quadro(T) {
  requestAnimationFrame(quadro); alvo = scrollY;
  if (Math.abs(alvo - y) > .3) { y = calmo || Math.abs(alvo - y) > H * 1.5 ? alvo : y + (alvo - y) * .2; if (Math.abs(alvo - y) <= .3) y = alvo; pintar(); }
  festa(T); pisca(T); desenhaGL(T); desenhaNeg(T); desenhaBayer(T); desenhaMapa(T);
}
const cheio = () => topo.classList.toggle('cheio', scrollY > H - 62); addEventListener('scroll', cheio, { passive: true });

/* ---------- hero: a foto pisca entre normal e negativo, no tempo da música (no máximo 3 trocas por segundo) ---------- */
const BATE = 60000 / 130, minis = $$('#mini img'); let miniEm = -1;
const DANCA = [-1, -1, -1, 0, 1, -1, 0, 1, -1, -1, 1, 0]; // -1 normal, 0 vermelho e branco, 1 preto e vermelho
/* fotos que piscam: normal, negativo claro, negativo escuro. São imagens prontas (assets/neg), não dependem da placa de vídeo */
const PISCA = $$('.pisca').map(f => { const base = $$('img', f), o = { f, k: 0, r: 0, quer: 0, x: 0, y: 0, mx: 0, my: 0 };
  o.fotos = f.dataset.pisca.split(',').map((n, i) => [base[i], ...[0, 1].map(m => { const x = new Image(); x.alt = ''; x._src = `assets/neg/${n}-${m}.webp`; f.append(x); return x; })]);
  if (!calmo) { new IntersectionObserver(([e]) => o.vis = e.isIntersecting).observe(f);
    const q = new IntersectionObserver(async ([e]) => { if (!e.isIntersecting) return; q.disconnect(); await Promise.all(o.fotos.flat().map(x => { if (x._src) x.src = x._src; x.loading = 'eager'; return x.decode().catch(() => {}); })); o.ok = true; }, { rootMargin: '250% 0px' }); q.observe(f); }
  if (f.matches('.bio-foto')) { const vai = e => { const b = f.getBoundingClientRect(), t = e.pointerType !== 'mouse'; o.mx = e.clientX - b.left; o.my = e.clientY - b.top; if (o.r < 4) { o.x = o.mx; o.y = o.my; } o.quer = b.width * (t ? .3 : .22); o.ate = t ? performance.now() + 1600 : Infinity; };
    f.addEventListener('pointermove', vai); f.addEventListener('pointerdown', vai); f.addEventListener('pointerleave', () => o.ate = 0); }
  return o; });
function mostra(o, i, m) { o.fotos.forEach((t, a) => t.forEach((x, b) => x.classList.toggle('on', a === i && (b === m || (b === 0 && o.r > 1))))); }
function pisca(T) { // no mouse (ou no dedo), a bio para de piscar e vira a lente circular
  const b = Math.floor(T / (BATE * .75)), q = DANCA[b % DANCA.length], antes = DANCA[(b + 11) % DANCA.length];
  for (const o of PISCA) { if (!o.vis || !o.ok || !aberto) continue;
    if (T > (o.ate || 0)) o.quer = 0; o.r += (o.quer - o.r) * .16; const lente = o.quer > 0 || o.r > 1, n = o.fotos[o.k][1];
    if (lente) { o.x += (o.mx - o.x) * .25; o.y += (o.my - o.y) * .25; n.style.clipPath = `circle(${o.r.toFixed(1)}px at ${o.x.toFixed(1)}px ${o.y.toFixed(1)}px)`; o.b = -1; mostra(o, o.k, 1); continue; }
    if (o.b === b) continue; o.b = b; o.r = 0; n.style.clipPath = ''; if (q >= 0 && antes < 0) o.k = (o.k + 1) % o.fotos.length; mostra(o, o.k, q + 1); } }
function festa(T) {
  if (y > H || !aberto) return; const b = calmo ? 0 : Math.floor(T / (BATE * .75)), m = Math.floor(b / 2) % minis.length;
  if (m !== miniEm) { miniEm = m; minis.forEach((x, i) => x.classList.toggle('on', i === m)); }
}

/* ---------- WebGL: um só contexto desenha tudo e copia para a tela de cada bloco ---------- */
const RUIDO = `float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`;
const COBRE = `vec2 cobre(vec2 u,vec2 r,vec2 v,vec2 o){float a=r.x/r.y,b=v.x/v.y;vec2 s=a>b?vec2(1.,b/a):vec2(a/b,1.);return u*s+(1.-s)*o;}`;
const frVid = $('#fr-video video'), rato = { x: -999, y: -999 };
addEventListener('pointermove', e => { rato.x = e.clientX; rato.y = e.clientY; }, { passive: true });
const GLS = {
  numeros: { esc: 1, img: 'assets/ilus/numeros.webp', // foto dele em pontos de impressão, com ondas de grave e reação ao mouse
    u: (cv, w, h) => { const r = cv.getBoundingClientRect(); return { m: [rato.x - r.left, rato.y - r.top], c: [cel.matches ? 3.6 : 5, .5], ph: [w * 1.56, w * -.03] }; },
    f: `uniform vec2 m;uniform vec2 c;uniform vec2 ph;void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);mat2 R=mat2(.7071,.7071,-.7071,.7071);vec2 q=R*p/c.x,i=floor(q)+.5,o=(i*c.x)*R;
     float pw=ph.x*.6667;vec2 u=vec2((o.x-r.x*c.y)/pw+.5,(o.y-ph.y)/ph.x);float k=0.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)k=texture2D(a,u).r;
     float d=length(o-r*vec2(c.y,.55)),w=sin(d*.018-t*5.)*.5+.5;w*=w*w;float dm=length(o-m);float g=exp(-dm*dm/16000.);
     float z=k*(.88+.2*w)+.03+.16*w*exp(-d/r.x*1.6)+g*(.42+.12*sin(dm*.09-t*9.));float raio=sqrt(clamp(z,0.,1.))*.66;
     float e=smoothstep(raio+.09,raio-.09,length(q-i));gl_FragColor=vec4(mix(vec3(.965,.937,.914),vec3(.047,.016,.02),e),1.);}` },
  frase: { esc: .85, max: 960, vid: () => frVid, // vídeo em preto, vermelho e branco; a cada pedaço da frase ele vira negativo e se parte em fatias
    u: () => { const e = performance.now() - batida, k = Math.max(0, 1 - e / 520); return { k: [k, e < 230 ? 1 : e < 460 ? 2 : 0] }; },
    f: `uniform vec2 k;${RUIDO}${COBRE}
     void main(){vec2 f=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y),u=f/r;float q=floor(t*14.),fx=floor(u.y*13.+h(vec2(q,3.))*2.);float pulo=step(1.-.75*k.x-.035,h(vec2(fx,q)));
     u.x+=(h(vec2(fx,q+7.))-.5)*pulo*(.05+.3*k.x);vec2 c=(u-.5)*(1.-.12*k.x*k.x)+.5;c=cobre(clamp(c,0.,1.),r,va,vec2(.5,.16));float ab=.004+.02*k.x;
     vec3 a1=texture2D(a,c).rgb,a2=texture2D(a,c+vec2(ab,0.)).rgb;float l=dot(a1,vec3(.3,.62,.08)),l2=dot(a2,vec3(.3,.62,.08));l=smoothstep(.0,.95,pow(l,.85));l2=smoothstep(.0,.95,pow(l2,.85));
     vec3 P=vec3(.047,.016,.02),V=vec3(.93,.11,.086),C=vec3(.965,.937,.914);vec3 o=mix(P,V,smoothstep(0.,.5,l2));o=mix(o,C,smoothstep(.6,1.2,l)*.95);
     float ne=1.-l;if(k.y>1.5)o=mix(V*.88,C,smoothstep(.15,.95,ne));else if(k.y>.5)o=mix(P,V,smoothstep(.2,.95,ne));
     o*=.94+.06*sin(f.y*3.14159*.5);o+=(h(f+t*3.)-.5)*.09;gl_FragColor=vec4(o,1.);}` }
};
let g, tela3, tex, ultGL = 0, vidas = 4;
function programa(nome, f) { const P = g.createProgram();
  [[g.VERTEX_SHADER, 'attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}'], [g.FRAGMENT_SHADER, `#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform vec2 r;uniform float t;uniform float yo;uniform sampler2D a;uniform vec2 va;${f.replaceAll('gl_FragCoord', '(gl_FragCoord-vec4(0.,yo,0.,0.))')}`]].forEach(([tp, src]) => { const x = g.createShader(tp); g.shaderSource(x, src); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS) && !g.isContextLost()) console.error(nome, g.getShaderInfoLog(x)); g.attachShader(P, x); });
  g.bindAttribLocation(P, 0, 'q'); g.linkProgram(P); return P; }
function alvoGL(w, h) { if (tela3.width < w) tela3.width = w; if (tela3.height < h) tela3.height = h; g.viewport(0, tela3.height - h, w, h); g.enable(g.SCISSOR_TEST); g.scissor(0, tela3.height - h, w, h); }
function ligaGL() {
  if (calmo) return semGL(); tela3 = document.createElement('canvas'); tela3.width = tela3.height = 16; g = tela3.getContext('webgl', { antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); if (!g) return semGL();
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  tex = () => { const x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(([a, b]) => g.texParameteri(g.TEXTURE_2D, a, b)); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(4)); return x; };
  for (const k in GLS) { const o = GLS[k]; o.cv = $(`[data-gl="${k}"]`); o.c2 = o.cv.getContext('2d');
    const P = programa(k, o.f);
    o.P = P; o.l = {}; o.t1 = tex(); o.va = [16, 9]; o.pronto = !o.img && !o.vid && !o.dom; o.src = '';
    if (o.img) { const im = new Image(); im.onload = () => { g.bindTexture(g.TEXTURE_2D, o.t1); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); o.pronto = true; }; im.src = o.img; }
    if (!o.io) (o.io = new IntersectionObserver(([e]) => o.vis = e.isIntersecting)).observe(o.cv); o.ct = -1; }
  ligaNeg(); glOk = true; $$('.gl').forEach(c => c.style.display = ''); document.body.classList.add('comgl');
  tela3.addEventListener('webglcontextlost', () => { semGL(); setTimeout(refaz, 500); setTimeout(() => { ligaGL(); pintar(); }, vidas-- > 0 ? 900 : 30000); }); // a placa pode derrubar o contexto: tenta de novo
}
function semGL() { glOk = false; document.body.classList.remove('comgl'); $$('.gl').forEach(c => c.style.display = 'none'); NEGS.forEach(n => n.cv.style.visibility = 'hidden'); pintar(); } // fica o CSS: degradê, vídeo comum e fundo chapado
function desenhaGL(T) {
  if (!glOk || T - ultGL < 14) return; ultGL = T;
  for (const k in GLS) { const o = GLS[k], cv = o.cv; if (!o.vis || (o.ativo && !o.ativo())) { if (o.ativo && o.vis && !o.limpo) { o.limpo = true; cv.style.visibility = 'hidden'; } continue; }
    if (o.limpo) { o.limpo = false; cv.style.visibility = ''; }
    g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, o.t1);
    if (o.vid) { const v = o.vid(); if (v && v.readyState >= 2) { if (v.currentTime !== o.ct || !o.pronto) { g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, v); o.ct = v.currentTime; o.va = [v.videoWidth, v.videoHeight]; o.pronto = true; } } }
    if (o.dom) { const im = o.dom(); if (im.complete && im.naturalWidth && o.src !== im.currentSrc) { o.src = im.currentSrc; g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); o.va = [im.naturalWidth, im.naturalHeight]; o.pronto = true; } }
    if (!o.pronto) continue;
    const e = Math.min(o.esc, (o.max || 1920) / cv.clientWidth), w = Math.round(cv.clientWidth * e), h = Math.round(cv.clientHeight * e); if (!w || !h) continue;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } if (tela3.width < w) tela3.width = w; if (tela3.height < h) tela3.height = h;
    g.viewport(0, tela3.height - h, w, h); g.enable(g.SCISSOR_TEST); g.scissor(0, tela3.height - h, w, h); g.useProgram(o.P); const L = n => o.l[n] ??= g.getUniformLocation(o.P, n);
    g.uniform2f(L('r'), w, h); g.uniform1f(L('t'), calmo ? 1 : (T / 1000) % 1000); g.uniform1i(L('a'), 0); g.uniform2f(L('va'), ...o.va); const u = o.u(cv, w, h); for (const n in u) g.uniform2f(L(n), ...u[n]);
    g.uniform1f(L('yo'), tela3.height - h); g.drawArrays(g.TRIANGLES, 0, 3); o.c2.globalCompositeOperation = 'copy'; o.c2.drawImage(tela3, 0, 0, w, h, 0, 0, w, h); }
}

/* ---------- mapa do Paraná com as divisas dos municípios: a cidade bate como um grave e a região em volta vai ficando vermelha ---------- */
const mp = $('#mapa'), mc = $('canvas', mp), m2 = mc.getContext('2d'), lis = $$('#lista li'), cids = Object.keys(K.cidades), forca = {}; const traco = document.createElement('canvas'), chao = document.createElement('canvas'), CPU = { willReadFrequently: true }; mc.addEventListener('contextrestored', () => mapaMede()); let escM = 1; let mun = [], divisas, mw = 0, mh = 0, mvis = false, ativa = 0, preso = 0, troca = 0, ultM = 0;
K.publicos.forEach(([, c, q]) => forca[c] = (forca[c] || 0) + q);
const PRM = PR.m.split('|').map(m => m.split(' ').map(q => q.split(',').map(v => v / 1000))), meio = q => q.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]).map(v => v / q.length);
mp.insertAdjacentHTML('beforeend', cids.map(c => { const [x, y] = meio(PRM[PR.ids[c]]); return `<button data-cidade="${c}" style="left:${x * 100}%;top:${y / .7006 * 100}%">${c}</button>`; }).join(''));
const mbs = $$('button', mp);
function acende(i) { ativa = i; const c = K.publicos[i][1]; lis.forEach((l, j) => l.classList.toggle('on', j === i)); mbs.forEach(b => b.classList.toggle('on', b.dataset.cidade === c)); }
lis.forEach((l, i) => { l.onpointerenter = e => { if (e.pointerType === 'mouse') { preso = 1; acende(i); } }; l.onpointerleave = () => { preso = 0; troca = performance.now(); }; l.onclick = () => { acende(i); troca = performance.now() + 5000; }; });
mbs.forEach(b => { const vai = () => { const n = K.publicos.map((p, i) => p[1] === b.dataset.cidade ? i : -1).filter(i => i >= 0); acende(n[(n.indexOf(ativa) + 1) % n.length]); troca = performance.now() + 5000; }; b.onclick = vai; b.onpointerenter = e => e.pointerType === 'mouse' && vai(); });
new IntersectionObserver(([e]) => mvis = e.isIntersecting).observe(mp);
function mapaMede() {
  mw = mp.clientWidth; mh = mp.clientHeight; if (!mw) return; const d = escM = Math.min(2, devicePixelRatio), z = mw - 4; mc.width = mw * d; mc.height = mh * d; m2.setTransform(d, 0, 0, d, 2 * d, 2 * d); divisas = new Path2D();
  mun = PRM.map((q, i) => { const P = new Path2D(); q.forEach(([a, b], j) => P[j ? 'lineTo' : 'moveTo'](a * z, b * z)); P.closePath(); divisas.addPath(P); const [x, y] = meio(q); return { P, q: q.map(([a, b]) => [a * z, b * z]), x: x * z, y: y * z, v: 0, cid: cids.find(c => PR.ids[c] === i) }; });
  traco.width = mc.width; traco.height = mc.height; const l = traco.getContext('2d', CPU); l.setTransform(d, 0, 0, d, 2 * d, 2 * d); l.lineJoin = 'round'; l.strokeStyle = '#0c0405'; l.lineWidth = Math.max(.7, mw / 900); l.stroke(divisas); chao.width = mc.width; chao.height = mc.height; const e = chao.getContext('2d', CPU); e.setTransform(d, 0, 0, d, 2 * d, 2 * d); e.fillStyle = '#f6efe9'; e.fill(divisas);
}
function desenhaMapa(T) {
  if (!mvis || !mun.length || T - ultM < 48) return; ultM = T; if (!preso && !calmo && T - troca > 2600) { troca = T; acende((ativa + 1) % K.publicos.length); }
  const t = calmo ? .3 : T / 1000, at = K.publicos[ativa][1], r = mc.getBoundingClientRect(), rx = rato.x - r.left, ry = rato.y - r.top, C = mun.filter(m => m.cid).map(m => [m.x, m.y, m.cid === at ? 1 : .3, (.06 + .0095 * forca[m.cid]) * mw]);
  const lote = Array.from({ length: 13 }, () => []); m2.setTransform(escM, 0, 0, escM, 2 * escM, 2 * escM); m2.clearRect(-2, -2, mw, mh); m2.save(); m2.setTransform(1, 0, 0, 1, 0, 0); m2.drawImage(chao, 0, 0); m2.restore();
  for (const m of mun) { let v = 0; for (const [cx, cy, f, al] of C) { const d = Math.hypot(m.x - cx, m.y - cy); if (d < al * 3.6) { const o = .5 + .5 * Math.sin(d / mw * 62 - t * 7); v += f * (.35 + .95 * o * o) * Math.exp(-d / al * .95); } }
    const dm = Math.hypot(m.x - rx, m.y - ry); if (dm < 80) v += (1 - dm / 80) * .8; if (m.cid) v = m.cid === at ? 1 : .85; m.v += (lim(v * 1.55) - m.v) * .3; lote[Math.round(lim(m.v) * 12)].push(m); }
  m2.fillStyle = '#d3120f'; lote.forEach((L, k) => { if (!k || !L.length) return; m2.globalAlpha = k / 12; m2.beginPath(); for (const { q } of L) { m2.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) m2.lineTo(q[i][0], q[i][1]); } m2.fill(); });
  m2.globalAlpha = 1; m2.strokeStyle = '#0c0405'; m2.save(); m2.setTransform(1, 0, 0, 1, 0, 0); m2.drawImage(traco, 0, 0); m2.restore();
  for (const m of mun) if (m.cid === at) { m2.lineWidth = 2.5 + 2 * Math.pow(.5 + .5 * Math.sin(t * 13.6), 5); m2.stroke(m.P); }
}

/* ---------- negativo de filme: a foto chega em negativo e se revela pelos tons; no mouse, volta ao negativo ---------- */
const NEGS = []; let nP, nL;
const NEG = `uniform vec4 e;uniform vec4 z;${RUIDO}
void main(){vec2 f=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y),u=f/r;float a1=r.x/r.y,b1=va.x/va.y;vec2 s=a1>b1?vec2(1.,b1/a1):vec2(a1/b1,1.);vec2 c=u*s+(1.-s)*e.xy;
 vec3 o=texture2D(a,c).rgb;float l=clamp((dot(o,vec3(.45,.4,.15))-e.z)/(e.w-e.z),0.,1.);float v=clamp((1.-l-.5)*1.1+.5+(h(floor(f))-.5)*.1,0.,1.);
 vec3 q=z.y>.5?mix(vec3(.047,.016,.02),vec3(.933,.11,.086),smoothstep(.08,.95,v)):mix(vec3(.827,.071,.059),vec3(.965,.937,.914),smoothstep(.12,.92,v));
 float p=clamp((z.x-l*.35)/.65,0.,1.);p=p*p*(3.-2.*p);if(z.x>=1.)p=1.;gl_FragColor=vec4(mix(q,o,p),1.);}`;
function negativo(fig, manual) { const cv = document.createElement('canvas'), n = { fig, im: $('img', fig), cv, c2: cv.getContext('2d'), p: 1, modo: NEGS.length % 2, manual, tx: new Map() }; cv.className = 'neg'; cv.setAttribute('aria-hidden', 'true'); fig.append(cv); NEGS.push(n); fig._neg = n; new IntersectionObserver(([e]) => n.vis = e.isIntersecting).observe(fig); return n; }
function revela(fig) { const n = fig._neg; if (!n || calmo || n.manual) return; n.modo ^= 1; n.p = 0; anima(n, 1, 1300, 180); }
function anima(n, para, dur, esp = 0) { n.de = n.p; n.para = para; n.t0 = performance.now() + esp; n.dur = dur; }
function ligaNeg() { nP = programa('neg', NEG); nL = {}; NEGS.forEach(n => n.tx = new Map()); }
function texNeg(n) { const x = n.tx.get(n.im); if (!x) prepara(n, n.im); return x?.t ? x : null; }
async function prepara(n, im) { if (!glOk || n.tx.has(im)) return; const tx = n.tx; tx.set(im, {}); im.loading = 'eager'; try { await im.decode(); } catch { tx.delete(im); return; } const b = await createImageBitmap(im, { resizeWidth: Math.min(900, im.naturalWidth), resizeQuality: 'medium' }); if (!glOk || n.tx !== tx) return; let x;
  x = { t: tex(), w: im.naturalWidth, h: im.naturalHeight }; g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, b);
  const c = document.createElement('canvas'); c.width = c.height = 40; const q = c.getContext('2d', { willReadFrequently: true }); q.drawImage(b, 0, 0, 40, 40); const d = q.getImageData(0, 0, 40, 40).data, L = []; for (let i = 0; i < d.length; i += 4) L.push((d[i] * .45 + d[i + 1] * .4 + d[i + 2] * .15) / 255); L.sort((a, b) => a - b); x.lo = L[32]; x.hi = L[1568] + .01; const [px, py] = getComputedStyle(im).objectPosition.split(' ').map(v => parseFloat(v) / 100); x.pos = [px, py]; tx.set(im, x); }
function desenhaNeg(T) {
  if (!glOk || g.isContextLost()) return;
  for (const n of NEGS) { if (!n.vis) continue; if (n.t0 && !n.manual) { const k = lim((T - n.t0) / n.dur); n.p = mix(n.de, n.para, 1 - Math.pow(1 - k, 3)); if (k >= 1) n.t0 = 0; }
    const on = n.p < 1, x = on && texNeg(n); if (!x) { if (n.liga) { n.liga = false; n.cv.style.visibility = 'hidden'; } continue; }
    const e = Math.min(1.25, devicePixelRatio, 1300 / n.cv.clientWidth), w = Math.round(n.cv.clientWidth * e), h = Math.round(n.cv.clientHeight * e); if (!w || !h) continue; if (n.cv.width !== w || n.cv.height !== h) { n.cv.width = w; n.cv.height = h; }
    alvoGL(w, h); g.useProgram(nP); const L = k => nL[k] ??= g.getUniformLocation(nP, k); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, x.t); g.uniform1i(L('a'), 0); g.uniform2f(L('r'), w, h); g.uniform2f(L('va'), x.w, x.h); g.uniform1f(L('yo'), tela3.height - h); g.uniform4f(L('e'), x.pos[0], x.pos[1], x.lo, x.hi); g.uniform4f(L('z'), n.p, n.modo, 0, 0);
    g.drawArrays(g.TRIANGLES, 0, 3); n.c2.globalCompositeOperation = 'copy'; n.c2.drawImage(tela3, 0, 0, w, h, 0, 0, w, h); if (!n.liga) { n.liga = true; n.cv.style.visibility = 'visible'; } }
}
const olhoN = new IntersectionObserver(es => es.forEach(e => { const f = e.target; if (!e.isIntersecting) return f._viu = 0; if (e.intersectionRatio < .3 || f._viu) return; f._viu = 1; const im = $('img', f), vai = async () => { await prepara(f._neg, im); revela(f); }; vai(); }), { threshold: [0, .3] });
const olhoP = new IntersectionObserver(es => es.forEach(async e => { if (!e.isIntersecting) return; olhoP.unobserve(e.target); while (!glOk && vidas > 0) await espera(300); for (const im of $$('img', e.target)) { await prepara(e.target._neg, im); await espera(140); } }), { rootMargin: '150% 0px' });
if (!calmo) { $$('[data-neg]').forEach(f => { const m = f.dataset.neg, n = negativo(f); olhoN.observe(f); if (m) return;
    f.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { n.modo ^= 1; anima(n, 0, 350); } }); f.addEventListener('pointerleave', e => e.pointerType === 'mouse' && anima(n, 1, 700)); });
  capas.forEach(b => negativo(b)); galNeg = negativo(mold, true); NEGS.forEach(n => olhoP.observe(n.fig)); }

/* ---------- fundo: pontilhado Bayer que respira; abre espaço em volta do texto e solta uma onda a cada clique e a cada compasso ---------- */
const by2 = (x, y) => { x = Math.floor(x); y = Math.floor(y); const v = x / 2 + y * y * .75; return v - Math.floor(v); }, by4 = (x, y) => by2(x / 2, y / 2) * .25 + by2(x, y), by8 = (x, y) => by4(x / 2, y / 2) * .25 + by2(x, y);
const sem = n => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };
function ruido3(x, y, z) { const a = Math.floor(x), b = Math.floor(y), c = Math.floor(z), f = v => v * v * v * (v * (v * 6 - 15) + 10), u = f(x - a), v = f(y - b), w = f(z - c), o = a + b * 57 + c * 113, m = (p, q, t) => p + (q - p) * t;
  return m(m(m(sem(o), sem(o + 1), u), m(sem(o + 57), sem(o + 58), u), v), m(m(sem(o + 113), sem(o + 114), u), m(sem(o + 170), sem(o + 171), u), v), w) * 2 - 1; }
const nuvem = (x, y, t) => { let s = 1, f = 1; for (let i = 0; i < 5; i++) { s += ruido3(x * 4 * f, y * 4 * f, t * f); f *= 1.25; } return (s * .5 + .5) * .5 - .65; };
const TINTA = { hero: ['#d3120f', .3], claro: ['#d3120f', .26], preto: ['#d3120f', .26], vermelho: ['#8d0c0b', .3], frase: ['#a30f0d', .24] };
const FUNDOS = $$('.bayer').map(cv => { const f = { cv, c: cv.getContext('2d'), tinta: TINTA[cv.dataset.bayer], ondas: [], prox: 0 }; new IntersectionObserver(([e]) => f.vis = e.isIntersecting).observe(cv); return f; });
let carimbos = {}; const refaz = () => { carimbos = {}; FUNDOS.forEach(f => f.nv?.fill(-1)); };
function carimbo(cor, px, d) { return carimbos[cor + px + d] ??= (() => { const z = 8 * px * d, c = document.createElement('canvas'); c.width = z * 65; c.height = z; const x = c.getContext('2d'); x.fillStyle = cor; x.beginPath(); for (let n = 1; n < 65; n++) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if (by8(i, j) >= 1 - n / 64) { const X = n * z + (i + .5) * px * d, Y = (j + .5) * px * d; x.moveTo(X + px * d * .33, Y); x.arc(X, Y, px * d * .33, 0, 6.284); } x.fill(); c.addEventListener('contextrestored', refaz); return c; })(); }
function bayerMede() { FUNDOS.forEach(f => { const { cv } = f, w = cv.clientWidth, h = cv.clientHeight; if (!w) return; const d = Math.min(2, devicePixelRatio), px = f.px = cel.matches ? 5 : 6, L = f.L = px * 8; cv.width = w * d; cv.height = h * d; f.d = d; f.C = Math.ceil(w / L); f.R = Math.ceil(h / L); f.w = w; f.h = h; f.nv = new Int16Array(f.C * f.R).fill(-1); f.livre = new Float32Array(f.C * f.R).fill(1);
    const r = cv.getBoundingClientRect(), pai = cv.parentNode, T = $$('h2,h3,p,ol,ul,.rod-pe,.trilho,.moldura,.hero-mini,.ms-titulo,.ms-info,.mapa,.cabeca,.prog,.rod-nav,.botoes', pai).filter(e => e.offsetWidth > 2 && !e.closest('.fr-texto,.so-leitor') && !e.matches('.gal-palavra')).map(e => { const q = e.getBoundingClientRect(); return [q.left - r.left, q.top - r.top, q.right - r.left, q.bottom - r.top]; }); if (f.cv.dataset.bayer === 'hero') { const q = topo.getBoundingClientRect(); T.push([0, 0, w, q.height * .72]); }
    for (let j = 0; j < f.R; j++) for (let i = 0; i < f.C; i++) { const x = (i + .5) * L, y = (j + .5) * L; let m = 1; for (const [a, b, c, e] of T) { const dx = Math.max(a - x, 0, x - c), dy = Math.max(b - y, 0, y - e); m = Math.min(m, lim((Math.hypot(dx, dy) - L * .5) / (L * 1.1))); } f.livre[j * f.C + i] = m; } }); }
addEventListener('pointerdown', e => FUNDOS.forEach(f => { if (!f.vis) return; const r = f.cv.getBoundingClientRect(); f.ondas.push([e.clientX - r.left, e.clientY - r.top, performance.now()]); }));
let ultB = 0;
function desenhaBayer(T) {
  if (T - ultB < 62) return; ultB = T; const t = calmo ? 3 : T / 1000;
  for (const f of FUNDOS) { if (!f.vis || !f.nv || (calmo && f.ok)) continue; f.ok = 1; const { C, R, L, c, d, nv, livre } = f, [cor, base] = f.tinta, K8 = carimbo(cor, f.px, d), Hh = Math.min(f.h, H), r = f.cv.getBoundingClientRect(), rx = rato.x - r.left, ry = rato.y - r.top;
    if (!calmo && T > f.prox) { f.prox = T + BATE * 4; f.ondas.push([Math.random() * f.w, -r.top + Math.random() * H, T]); } f.ondas = f.ondas.filter(o => T - o[2] < 2600);
    for (let j = 0; j < R; j++) { const y = (j + .5) * L; if (y + r.top < -L || y + r.top > H + L) continue; for (let i = 0; i < C; i++) { const q = j * C + i, m = livre[q]; let n = 0; if (m > 0) { const x = (i + .5) * L; let v = Math.max(0, nuvem(x / Hh, y / Hh, t * .1) + base);
          for (const [ox, oy, ot] of f.ondas) { const s = (T - ot) / 1000, D = Math.hypot(x - ox, y - oy) / Hh; v = Math.max(v, Math.exp(-Math.pow((D - .42 * s) / .08, 2)) * Math.exp(-s * .9) * Math.exp(-D * 1.6)); }
          const D = Math.hypot(x - rx, y - ry) / Hh; if (D < .3) v += .3 * Math.exp(-D * D * 60); n = Math.round(lim(v * m) * 64); }
        if (n === nv[q]) continue; nv[q] = n; const X = i * L * d, Y = j * L * d, z = L * d; c.clearRect(X, Y, z, z); if (n) c.drawImage(K8, n * z, 0, z, z, X, Y, z, z); } } }
}

/* ---------- redes: a foto se parte em fatias, fraco sempre e forte no mouse ---------- */
if (!calmo) { const G = $$('.rede').map(a => { const b = $('.rede-foto', a), im = $('img', b), F = Array.from({ length: 11 }, (_, i) => { const s = im.cloneNode(); s.className = 'fatia'; s.loading = 'eager'; s.style.clipPath = `inset(${100 / 11 * i}% 0 ${100 - 100 / 11 * (i + 1) - .1}% 0)`; b.append(s); return s; }), o = { F }; a.addEventListener('pointerenter', () => o.forte = 1); a.addEventListener('pointerleave', () => o.forte = 0); return o; }); let rv = false; new IntersectionObserver(([e]) => rv = e.isIntersecting).observe($('#paineis'));
  setInterval(() => { if (!rv) return; const T = performance.now(); G.forEach((o, k) => { const f = o.forte ? 1 : (T + k * 900) % 2800 < 420 ? .75 : .12; o.F.forEach(s => { const pula = Math.random() < .5 * f; s.style.transform = pula ? `translateX(${((Math.random() - .5) * 26 * f).toFixed(1)}%)` : ''; }); }); }, 80); }

/* ---------- vídeos: só tocam quando aparecem ---------- */
const olhoV = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: i }) => { v._vis = i; if (i && !v.src) v.src = v.dataset.src; i ? v.play().catch(() => {}) : v.pause(); }), { threshold: .05 });
$$('.drop video').forEach(v => olhoV.observe(v)); new IntersectionObserver(([e]) => { const i = e.isIntersecting; if (i && !frVid.src) frVid.src = frVid.dataset.src; i ? frVid.play().catch(() => {}) : frVid.pause(); }, { rootMargin: '120% 0px' }).observe($('#frase'));
let perto = false; new IntersectionObserver(([e]) => perto = e.isIntersecting, { rootMargin: '40% 0px' }).observe($('#aovivo'));
setInterval(() => filmes.forEach(f => { const v = f.firstChild; if (perto && !v.src) { v.src = v.dataset.src; v.load(); } const q = perto && f._quer !== false && !tela.open; if (q && v.paused) v.play().catch(() => {}); else if (!q && !v.paused) v.pause(); }), 250);

/* ---------- vídeo com som ---------- */
const tela = $('#tela'), tv = $('video', tela);
const abrir = n => { tv.src = `assets/videos/d${n}.mp4`; tv.poster = `assets/videos/p${n}.webp`; tela.showModal(); tv.play().catch(() => {}); };
document.addEventListener('click', e => { const b = e.target.closest('[data-abre]'); if (b) abrir(b.dataset.abre); });
$('#comsom').onclick = () => abrir(filmes[filmeAtual].dataset.drop);
$('.fechar').onclick = () => tela.close(); tela.addEventListener('click', e => e.target === tela && tela.close());
tela.addEventListener('close', () => { tv.pause(); tv.removeAttribute('src'); tv.load(); });
const tr = $('#trilho'); $$('[data-seta]').forEach(b => b.onclick = () => tr.scrollBy({ left: b.dataset.seta * tr.clientWidth * .7, behavior: 'smooth' }));
const rolaDrops = () => { const v = (tr.scrollLeft + tr.clientWidth) / tr.scrollWidth; bDrops([v], `0${Math.min(K.drops, Math.max(1, Math.round(v * K.drops)))}/0${K.drops}`); }; tr.addEventListener('scroll', rolaDrops, { passive: true }); rolaDrops();

/* ---------- faixas, release, contadores ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-ouvir]'); if (!b) return;
  $$('#ms-info iframe').forEach(i => { const p = i.parentNode; p.innerHTML = p._html; });
  const p = b.parentNode; p._html = p.innerHTML; p.innerHTML = `<iframe title="Player do Spotify" src="https://open.spotify.com/embed/track/${b.dataset.ouvir}?theme=0" allow="autoplay; encrypted-media; clipboard-write" loading="lazy"></iframe>`; });
const aviso = t => { const a = $('#aviso'); a.textContent = t; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), 2200); };
$('#copiar').onclick = async () => { const t = $$('#release p').map(p => p.textContent.trim()).join('\n\n'); try { await navigator.clipboard.writeText(t); aviso('Release copiado'); } catch { prompt('Copie o release:', t); } };
$('#vermais').onclick = e => { const on = $('#mais').classList.toggle('on'); e.target.textContent = on ? 'Ver menos' : 'Ver mais'; e.target.setAttribute('aria-expanded', on); };
new ResizeObserver(() => medir()).observe($('#bio'));
const fmt = { 15: n => Math.round(n), 1.5: n => n.toFixed(1).replace('.', ',') };
function contar(e, f = +e.dataset.conta, F) { F ||= e.closest('#lista') ? n => Math.round(n) + 'K+' : fmt[f]; if (calmo) return; const i = performance.now(), d = 1300, esp = $$(`[data-esp="${e.dataset.conta}"]`);
  (function q(t) { const k = lim((t - i) / d); e.textContent = F(k === 1 ? f : f * (1 - Math.pow(1 - k, 4))); esp.forEach(x => x.textContent = e.textContent); if (k < 1) requestAnimationFrame(q); })(i); }
const olho = new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting) return; olho.unobserve(x.target); x.target.classList.add('vista'); if (x.target.closest('.num-txt')) { const i = [...nTxt.children].indexOf(x.target); if (i >= 0) nFotos.forEach(o => o.c.children[i].classList.add('vista')); } if (x.target.dataset.conta) contar(x.target); }), { threshold: .3 });

/* ---------- entrada ---------- */
let larg = innerWidth; addEventListener('resize', () => { if (cel.matches && innerWidth === larg) return; larg = innerWidth; medir(); pintar(); rolaDrops(); });
const abre = $('#abre'), nf = cel.matches ? 9 : 7, nomes = K.faixas.map(f => f.nome); abre.style.setProperty('--n', nf);
abre.innerHTML = Array.from({ length: nf }, (_, i) => { const r = nomes.slice(i % nomes.length).concat(nomes.slice(0, i % nomes.length)).map(n => `<span>${n}</span>`).join(''); return `<div class="fita" style="--i:${i};--l:${i % 2 ? 1 : -1};--g:-4deg"><div class="fita-anda">${r + r}</div></div>`; }).join('');
const espera = ms => new Promise(r => setTimeout(r, calmo ? 0 : ms)), limite = (p, ms) => Promise.race([p, espera(ms)]);
document.fonts.load('850 100px Archivo').then(() => document.fonts.load('300 100px Archivo')).then(async () => {
  medir(); y = scrollY; cheio(); Object.values(cenas).forEach(c => c(0)); pintar(); ligaGL(); requestAnimationFrame(quadro);
  if (!calmo) { requestAnimationFrame(() => abre.classList.add('entra')); await espera(2300); await limite($('.hero-foto img').decode().catch(() => {}), 2500); }
  abre.classList.add('sai'); abre.classList.remove('entra'); aberto = true; document.body.classList.remove('carregando'); $$('[data-sobe],[data-conta]').forEach(e => olho.observe(e)); await espera(1300); abre.remove(); });
})();
