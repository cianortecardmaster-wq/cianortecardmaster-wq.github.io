/* O HTML gerado pelo Jekyll mantém o resultado legível sem scripts. */
(() => {
  'use strict';
  const page = document.querySelector('.aa');
  if (!page) return;

  // Quando não há sprite próprio, o navegador desenha uma miniatura em baixa
  // resolução, com cores reduzidas, usando o retrato do catálogo do site.
  function pixelate(img) {
    if (!img.naturalWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 48;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    try {
      const size = Math.min(img.naturalWidth, img.naturalHeight);
      ctx.imageSmoothingQuality = 'high';
      ctx.filter = 'contrast(1.22) saturate(1.25)';
      ctx.drawImage(img, (img.naturalWidth - size) / 2, (img.naturalHeight - size) / 2, size, size, 0, 0, 48, 48);
      const pixels = ctx.getImageData(0, 0, 48, 48);
      for (let i = 0; i < pixels.data.length; i += 4) {
        for (let c = i; c < i + 3; c++) pixels.data[c] = Math.round(pixels.data[c] / 20) * 20;
      }
      ctx.putImageData(pixels, 0, 0);
      img.hidden = true;
      img.after(canvas);
    } catch (_) { /* O retrato original continua visível. */ }
  }
  page.querySelectorAll('.aa-slot img').forEach(img => {
    const ready = () => {
      if (!img.naturalWidth) { img.hidden = true; return; }
      if (img.matches('.aa-auto')) pixelate(img);
    };
    if (img.complete) ready();
    else {
      img.addEventListener('load', ready, {once:true});
      img.addEventListener('error', ready, {once:true});
    }
  });

  const nav = page.querySelector('.aa-nav');
  const anchors = [...nav.querySelectorAll('a')].map(a => [a, document.getElementById(a.hash.slice(1))]);
  let scheduled = false;
  function currentSection() {
    const top = nav.offsetHeight + parseFloat(getComputedStyle(nav).top) + 70;
    let selected = anchors[0][0];
    for (const [a, target] of anchors) if (target && target.getBoundingClientRect().top <= top) selected = a;
    for (const [a] of anchors) {
      if (a === selected) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    scheduled = false;
  }
  function refresh() {
    if (!scheduled) requestAnimationFrame(currentSection);
    scheduled = true;
  }
  currentSection();
  addEventListener('scroll', refresh, {passive:true});
  addEventListener('resize', refresh, {passive:true});
  addEventListener('load', refresh, {once:true});

  // A busca genérica do site devolve uma única imagem. Para o pódio,
  // consultamos as impressões da GoAgain para escolher a frente com texto
  // e o código cadastrado para a versão do herói.
  const cards = [...page.querySelectorAll('.aa-card-link')];
  const heroRequests = new Map();
  const canonical = text => String(text || '').trim().normalize('NFC').toLowerCase();
  async function getPrintings(name) {
    const timeout = new AbortController();
    const timer = setTimeout(()=>timeout.abort(),12000);
    try {
      const url = 'https://api.goagain.dev/v1/cards?name='+encodeURIComponent(name)+'&type=Hero&limit=20';
      const response = await fetch(url,{signal:timeout.signal,referrerPolicy:'no-referrer'});
      if (!response.ok) return [];
      const {data} = await response.json();
      const hero = data?.find(item=>canonical(item.name)===canonical(name) && item.types?.includes('Hero'));
      return hero?.printings || [];
    } finally {
      clearTimeout(timer);
    }
  }
  function frontImages(prints, code) {
    const preferred = (code || '').toUpperCase();
    const id = preferred.replace(/^U-/,'').split('-')[0];
    const choices = [];
    for (const print of prints) {
      const src = print.image_url;
      if (!src || !/^https:\/\//i.test(src)) continue;
      const file = src.split(/[?#]/)[0].split('/').pop().toUpperCase().replace(/\.[A-Z0-9]+$/,'');
      if (/(^|[-_])(BACK|REVERSE)([-_]|$)/.test(file)) continue;
      const score = file===preferred ? 0 : print.id===id ? 1 : print.foiling==='S' ? 2 : 3;
      choices.push({src,score});
    }
    return [...new Set(choices.sort((a,b)=>a.score-b.score).map(item=>item.src))];
  }
  async function loadPodiumCard(link) {
    const {hero,printing,customCard} = link.dataset;
    const attach = async src => {
      if (!link.isConnected) return false;
      const image = new Image();
      image.className = 'aa-face';
      image.alt = 'Carta de '+hero;
      image.referrerPolicy = 'no-referrer';
      image.decoding = 'async';
      const ready = new Promise(resolve=>{
        image.onload = ()=>resolve(true);
        image.onerror = ()=>resolve(false);
      });
      image.src = src;
      if (!await ready || !link.isConnected) return false;
      link.querySelector('.aa-frame').append(image);
      link.href = image.src;
      link.setAttribute('aria-label',link.dataset.place+' lugar, '+link.dataset.player+'. Ampliar carta de '+hero);
      link.dispatchEvent(new Event('aa-card-ready'));
      return true;
    };
    try {
      if (customCard && await attach(customCard)) return;
      const key = canonical(hero);
      if (!heroRequests.has(key)) heroRequests.set(key,getPrintings(hero));
      const prints = await heroRequests.get(key);
      for (const src of frontImages(prints,printing).slice(0,3)) {
        if (!link.isConnected || await attach(src)) return;
      }
    } catch (_) { /* Com a GoAgain indisponível, o retrato permanece visível. */ }
    finally { link.removeAttribute('aria-busy'); }
  }
  cards.forEach(link=>{
    link.setAttribute('aria-busy','true');
    loadPodiumCard(link);
  });

  // O nome leva à classificação. A imagem abre o leitor de cartas.
  const reader = page.querySelector('.aa-reader');
  if (reader && reader.showModal) {
    const body = reader.querySelector('.aa-reader-content');
    const face = body.querySelector('img');
    const zoom = reader.querySelector('.aa-zoom');
    const animation = reader.querySelector('.aa-motion');
    const stepButtons = reader.querySelectorAll('[data-step]');
    const title = reader.querySelector('h2');
    let current = 0;
    let media;

    function scale(full) {
      body.classList.toggle('is-zoomed',full);
      zoom.textContent = full ? 'Ajustar' : 'Ampliar mais';
      zoom.setAttribute('aria-pressed', String(full));
      body.scrollTop = full ? (body.scrollHeight-body.clientHeight)*.72 : 0;
      body.scrollLeft = full ? (body.scrollWidth-body.clientWidth)/2 : 0;
    }
    function still() {
      if (media) {
        media.pause?.();
        media.remove();
        media = null;
      }
      animation.textContent = 'Ver animação';
      face.hidden = zoom.hidden = false;
      scale(false);
    }
    function showCard(index) {
      still();
      current = (index+cards.length)%cards.length;
      const link = cards[current];
      const card = link.querySelector('.aa-face:not([hidden])');
      const portrait = link.querySelector('.aa-art img:not([hidden])');
      const image = card || portrait;
      title.textContent = link.dataset.place+' • '+link.dataset.player+' — '+link.dataset.hero;
      face.alt = (card ? 'Carta de ' : 'Retrato de ')+link.dataset.hero;
      face.onerror = () => {
        if (card && portrait && face.src !== portrait.src) {
          face.alt = 'Retrato de '+link.dataset.hero;
          face.src = portrait.src;
        } else {
          face.onerror = null;
          face.hidden = zoom.hidden = true;
        }
      };
      if (image) face.src = image.currentSrc || image.src;
      else face.hidden = zoom.hidden = true;
      animation.hidden = !link.dataset.animation;
    }
    cards.forEach((link,i)=>{
      link.setAttribute('aria-haspopup','dialog');
      link.addEventListener('aa-card-ready',()=>{
        if (reader.open && current===i && !media) showCard(i);
      });
      link.addEventListener('click', e=>{
        if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || e.button !== 0) return;
        if (!link.querySelector('img:not([hidden])') && !link.dataset.animation) return;
        e.preventDefault();
        showCard(i);
        reader.showModal();
      });
    });
    stepButtons.forEach(btn=>{
      btn.hidden = cards.length<2;
      btn.addEventListener('click',()=>showCard(current+Number(btn.dataset.step)));
    });
    reader.addEventListener('keydown',e=>{
      if (body.classList.contains('is-zoomed') || cards.length<2) return;
      if (e.key==='ArrowLeft' || e.key==='ArrowRight') {
        e.preventDefault();
        showCard(current + (e.key==='ArrowLeft' ? -1 : 1));
      }
    });
    function toggleZoom(){ scale(!body.classList.contains('is-zoomed')); }
    zoom.addEventListener('click', toggleZoom);
    face.addEventListener('click', toggleZoom);
    // Animações opcionais só começam após uma escolha explícita do visitante.
    animation.addEventListener('click',()=>{
      if (media) { still();return; }
      const src=cards[current].dataset.animation;
      if (!src) return;
      scale(false);
      const video=/\.(mp4|webm)(?:[?#]|$)/i.test(src);
      const el=document.createElement(video?'video':'img');
      media=el;
      const failed=()=>{if (media===el) { still();animation.hidden=true; }};
      el.onerror=failed;
      if (video) el.muted=el.loop=el.playsInline=true;
      else el.alt='Arte animada de '+cards[current].dataset.hero;
      body.append(el);
      face.hidden=zoom.hidden=true;
      animation.textContent='Ver carta';
      el.src=src;
      if (video) el.play().catch(failed);
    });
    reader.querySelector('.aa-reader-close').addEventListener('click',()=>reader.close());
    reader.addEventListener('click',e=>{ if (e.target===reader) reader.close(); });
    reader.addEventListener('close',still);
  }

  // A arte para o feed é montada localmente com os mesmos nomes, campanhas e
  // retratos da página. Nenhum resultado é enviado para serviços de terceiros.
  const open = page.querySelector('.aa-save');
  if (!open || !document.createElement('canvas').getContext('2d')) return;
  const dialog = page.querySelector('.aa-dialog');
  if (!dialog.showModal) return;
  const download = dialog.querySelector('a');
  const status = page.querySelector('.aa-status');
  const bg = page.querySelector('.aa-view');
  const tower = page.querySelector('.aa-atlas');
  const levels = [...page.querySelectorAll('.aa-level')];
  // A classificação é sempre contínua. Em eventos maiores, também é possível
  // baixar imagens consecutivas, com no máximo dez nomes em cada uma.
  const chunks = [{first:0, end:levels.length}];
  const selector = dialog.querySelector('select');
  const total = Math.ceil(levels.length / 10);
  const filename = download.download;
  if (total > 1) {
    selector.add(new Option('Torre completa', '0'));
    for (let part=0; part<total; part++) {
      const first = Math.round(part * levels.length / total);
      const end = Math.round((part+1) * levels.length / total);
      chunks.push({first,end});
      selector.add(new Option('Parte '+(part+1)+' • '+(first+1)+'º ao '+end+'º', String(part+1)));
    }
    selector.parentElement.hidden = false;
  }
  function makePoster(part) {
    const {first, end} = chunks[part];
    const output = document.createElement('canvas');
    output.width = 1080;
    output.height = 1350;
    const ctx = output.getContext('2d');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    const font = size => { ctx.font = size+'px "Arena CC", sans-serif'; };
    function letter(text, x, y, size, limit, gold=false) {
      font(size);
      const adjust = Math.min(1, limit / ctx.measureText(text).width);
      size *= Math.max(.62, adjust);
      font(size);
      const fill = ctx.createLinearGradient(0,y-size*.42,0,y+size*.42);
      fill.addColorStop(0,gold?'#fffbd0':'#ffffff');
      fill.addColorStop(.4,gold?'#ffdd4f':'#fff6dd');
      fill.addColorStop(.9,gold?'#f2782f':'#ffc990');
      ctx.lineWidth = Math.max(3,size*.15);
      ctx.strokeStyle='#0e0319';
      ctx.strokeText(text,x,y+size*.08,limit);
      ctx.strokeText(text,x,y,limit);
      ctx.fillStyle = fill;
      ctx.fillText(text,x,y,limit);
    }
    // A parte central conserva a proporção da lua. Os extremos preenchem o 4:5.
    ctx.drawImage(bg,0,0,1536,120,-124,0,1328,245);
    ctx.drawImage(bg,0,120,1536,676,-124,245,1328,652);
    ctx.drawImage(bg,0,796,1536,228,-124,897,1328,453);
    const shade = ctx.createLinearGradient(0,0,0,1350);
    shade.addColorStop(0,'#0f002b15');
    shade.addColorStop(.85,'#12062a12');
    shade.addColorStop(1,'#09021ae8');
    ctx.fillStyle=shade;ctx.fillRect(0,0,1080,1350);
    const n = end - first;
    const capacity = part ? Math.ceil(levels.length / total) : n;
    const size = Math.max(1, Math.min(157,Math.floor((part ? 1110 : 1170)/(capacity+1.57))));
    const last = end === levels.length;
    const top = last ? Math.round(1220 - (n+.355)*size) : Math.round(693 - n*size/2);
    if (last) {
      const floor = ctx.createLinearGradient(0,1100,0,1230);
      floor.addColorStop(0,'#0b031900');
      floor.addColorStop(1,'#0b0319f2');
      ctx.fillStyle = floor;
      ctx.fillRect(0,1100,1080,250);
      if (!part && n <= 5) letter('TORRE DE HERÓIS',540,159,66,960,true);
    }

    // As medidas vêm das quatro peças da própria página, inclusive a coroa
    // e o rodapé de pedra. Nenhum recorte depende do número de jogadores.
    function stone(el, row) {
      const style = getComputedStyle(el);
      const read = prop => Number(style.getPropertyValue('--'+prop));
      const width = Math.round(size*tower.naturalWidth/read('span'));
      const start = top + row*size - Math.round(size*read('up'));
      const bottom = top + (row+1)*size + Math.round(size*read('down'));
      ctx.drawImage(tower,0,read('from'),tower.naturalWidth,read('slice'),
        Math.round((1080-width)/2),start,width,bottom-start);
    }
    const visible = levels.slice(first,end);
    visible.forEach((level, row) => {
      level.parentElement.querySelectorAll('.aa-stone').forEach(el=>stone(el,row));
    });
    if (part) {
      // Um corte do carrossel continua a coluna além da borda, sem duplicar
      // o campeão, as medalhas ou o alicerce em quadros intermediários.
      const middle = page.querySelector('[data-piece="andar"] .aa-stone');
      if (first) for (let r=-1; top+(r+1)*size>0; r--) stone(middle,r);
      if (!last) for (let r=n; top+r*size<1350; r++) stone(middle,r);
      const fade = ctx.createLinearGradient(0,0,0,1350);
      fade.addColorStop(0,'#0c0325f5');fade.addColorStop(.13,'#0c032500');
      fade.addColorStop(.88,'#0c032500');fade.addColorStop(1,'#0c0325f5');
      ctx.fillStyle=fade;ctx.fillRect(0,0,1080,1350);
      letter((first+1)+'º A '+end+'º   ·   '+part+'/'+total,540,46,35,970,true);
      function continuation(y, direction) {
        for (let k=0;k<2;k++) {
          ctx.fillStyle=k ? '#ce773e' : '#ffdc69';
          for (let x=-4;x<=4;x++) {
            ctx.fillRect(537+6*x,y+direction*(k*26-Math.abs(x)*4),6,9);
          }
        }
      }
      if (first) continuation(Math.round((top+80)/2),-1);
      if (!last) continuation(Math.round((top+n*size+1230)/2),1);
    }
    visible.forEach((level,row) => {
      const i = first+row;
      const side = i%2 ? -1 : 1;
      const y = top+row*size, center = y+size*.5, x = 540-size*.5;
      const slot = level.querySelector('.aa-slot');
      const portrait = slot.querySelector('canvas') || slot.querySelector('img');
      ctx.fillStyle='#100820';ctx.fillRect(x,y,size,size);
      ctx.fillStyle=['#ffdb4b','#e6eeff','#f8aa73'][i] || '#b6a3cf';
      ctx.fillRect(x+3,y+3,size-6,size-6);
      ctx.fillStyle='#24152d';ctx.fillRect(x+7,y+7,size-14,size-14);
      const edge = Math.max(2,Math.min(9,size*.09));
      const dest = [x+edge,y+edge,size-2*edge,size-2*edge];
      if(portrait && (portrait.tagName==='CANVAS'||portrait.naturalWidth)){
        ctx.imageSmoothingEnabled=false;
        const crop=portrait.dataset.crop;
        if (crop) {
          const [left,up,s]=crop.split(',').map(Number);
          ctx.drawImage(portrait,left,up,s,s,...dest);
        } else ctx.drawImage(portrait,...dest);
        ctx.imageSmoothingEnabled=true;
      }else letter(slot.querySelector('.aa-initial').textContent,540,center,size*.52,size*.8);
      const arrowX=540+side*(size*.5+17);
      const a=Math.min(23,size*.22);
      ctx.beginPath();ctx.moveTo(arrowX,center);
      ctx.lineTo(arrowX+side*a,center-a*.72);ctx.lineTo(arrowX+side*a,center+a*.72);
      ctx.closePath();ctx.strokeStyle='#190721';ctx.lineWidth=5;ctx.stroke();ctx.fillStyle='#ffd358';ctx.fill();
      const name = level.querySelector('strong').textContent.toLocaleUpperCase('pt-BR');
      const character = level.querySelector('.aa-meta span').textContent.toLocaleUpperCase('pt-BR');
      const score = level.querySelector('.aa-meta b').textContent;
      const labelX=540+side*286;
      const allowance=Math.min(385,2*(286-size*.5-17-a-13));
      const main=Math.min(57,size*.5);
      const sub=Math.min(34,size*.29);
      letter(name,labelX,center-sub*.53,main,allowance,true);
      letter(character+' · '+score,labelX,center+main*.51,sub,allowance);
    });
    const date=page.querySelector('time')?.innerText.replaceAll('/','.');
    const title=page.querySelector('h1').innerText;
    letter(['CC Masters',title,date].filter(Boolean).join(' · ').toUpperCase(),540,1274,35,980);
    return output;
  }
  let objectUrl = '';
  function display(part) {
    return new Promise((resolve,reject) => {
      makePoster(part).toBlob(blob=>{
        if (!blob) { reject(new Error('PNG'));return; }
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl=URL.createObjectURL(blob);
        dialog.querySelector('img').src=download.href=objectUrl;
        download.download = part ? filename.replace(/\.png$/i,'-parte-'+part+'-de-'+total+'.png') : filename;
        resolve();
      },'image/png');
    });
  }
  open.hidden=false;
  open.addEventListener('click',async()=>{
    if (objectUrl) { dialog.showModal();return; }
    open.disabled=true;
    status.textContent='Preparando a imagem…';
    try {
      await Promise.all([document.fonts.load('48px "Arena CC"'),bg.decode(),tower.decode(),
        ...levels.map(row=>row.querySelector('img')?.decode().catch(()=>{}))]);
      await display(0);
      status.textContent='';
      dialog.showModal();
    } catch (_) {
      status.textContent='Não foi possível gerar a imagem. Confira se as artes foram carregadas e tente de novo.';
    } finally {
      open.disabled=false;
    }
  });
  selector.addEventListener('change',async()=>{
    selector.disabled=true;
    download.hidden=true;
    try {
      await display(Number(selector.value));
    } catch (_) {
      dialog.close();
      status.textContent='Não foi possível gerar esta parte. Tente novamente.';
      selector.value='0';
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl='';
    } finally {
      selector.disabled=false;
      download.hidden=false;
    }
  });
  dialog.querySelector('.aa-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close();});
})();
