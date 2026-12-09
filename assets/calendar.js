// Dados, navegação do calendário e integração com agendas.
const data=[ {
  "name": "Janeiro", "theme": "Uma igreja forte", "events": [ {
    "start": 13, "end": 13, "title": "Reunião com supervisores"
  }
  ,  {
    "start": 17, "end": 17, "title": "Café com líderes, liderados e supervisores"
  }
  ,  {
    "start": 27, "end": 27, "title": "Reunião da diretoria"
  }
  ]
}
,  {
  "name": "Fevereiro", "theme": "O caminho para a maturidade", "events": [ {
    "start": 7, "end": 7, "title": "Café da comunhão — líderes, liderados e supervisores"
  }
  ,  {
    "start": 17, "end": 17, "title": "Reunião da diretoria"
  }
  ,  {
    "start": 24, "end": 24, "title": "Reunião com ministros e dirigentes de culto"
  }
  ,  {
    "start": 0, "end": 0, "title": "Cruzada evangelística"
  }
  ]
}
,  {
  "name": "Março", "theme": "Somos uma igreja", "events": [ {
    "start": 7, "end": 7, "title": "Reunião de alinhamento com supervisores"
  }
  ,  {
    "start": 10, "end": 10, "title": "Reunião da diretoria"
  }
  ,  {
    "start": 12, "end": 14, "title": "Aniversário da igreja"
  }
  ,  {
    "start": 17, "end": 20, "title": "Reunião de pastores e diretores em Campina Grande"
  }
  ]
}
,  {
  "name": "Abril", "theme": "Agora é sua vez", "events": [ {
    "start": 4, "end": 4, "title": "Café com líderes"
  }
  ,  {
    "start": 14, "end": 14, "title": "Reunião da diretoria"
  }
  ]
}
,  {
  "name": "Maio", "theme": "Mês da família", "events": [ {
    "start": 2, "end": 2, "title": "Café da comunhão"
  }
  ,  {
    "start": 19, "end": 19, "title": "Reunião da diretoria"
  }
  ,  {
    "start": 29, "end": 29, "title": "Reunião de supervisão na MVV"
  }
  ]
}
,  {
  "name": "Junho", "theme": "", "events": [ {
    "start": 6, "end": 6, "title": "Reunião de alinhamento com supervisores"
  }
  ,  {
    "start": 16, "end": 16, "title": "Reunião da diretoria"
  }
  ,  {
    "start": 25, "end": 27, "title": "Seminário de inverno"
  }
  ]
}
];
let m=0,selected=null;
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const ds=(m,d)=>`2027${pad(m+1)}${pad(d)}`;
const dateLabel=e=>e.start===0?'A definir':e.start===e.end?pad(e.start):`${pad(e.start)}–${pad(e.end)}`;
function item(e,m) {
  return `<div class="event"><span class="date">${dateLabel(e)}${e.start?`<span class="small">${data[m].name}</span>`:''}</span><div class="details">${e.title}<span class="small">${e.start?'Horário a definir':'Data a definir'}</span></div></div>`
}
function agenda() {
  let ev=data[m].events;
  let shown=selected===null?ev:ev.filter(e=>e.start&&e.start<=selected&&e.end>=selected);
  $('agenda').innerHTML=`<div class="heading"><h3>${selected===null?'Programação do mês':pad(selected)+' de '+data[m].name.toLowerCase()}</h3>${selected!==null?'<button class="plain action" id="reset">Ver mês inteiro</button>':''}</div>${shown.map(e=>item(e,m)).join('')||'<p class="muted">Nenhuma programação nesta data.</p>'}`;
  if($('reset'))$('reset').onclick=()=> {
    selected=null;
    render()
  }
}
function render() {
  let a=data[m];
  $('tabs').innerHTML=data.map((x,i)=>`<button aria-selected="${i===m}" aria-label="${x.name}" data-m="${i}">${x.name}</button>`).join('');
  $('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=> {
    m=+b.dataset.m;
    selected=null;
    render()
  }
  );
  $('monthTitle').textContent=a.name+' 2027';
  $('prev').disabled=m===0;
  $('next').disabled=m===5;
  $('theme').hidden=!a.theme;
  $('theme').innerHTML=`<small>${m===4?'Programação especial':'Tema do mês'}</small><strong>${a.theme}</strong>${m===4?'<span class="small">Durante todo o mês de maio</span>':''}`;
  let offset=new Date(2027,m,1).getDay(),total=new Date(2027,m+1,0).getDate();
  let cells=['D','S','T','Q','Q','S','S'].map(x=>`<span class="weekday">${x}</span>`);
  for(let i=0;
  i<offset;
  i++)cells.push('<span></span>');
  for(let d=1;
  d<=total;
  d++) {
    let hit=a.events.some(e=>e.start&&e.start<=d&&e.end>=d);
    cells.push(`<button class="day ${hit?'eventday':''}" data-day="${d}" aria-label="${d} de ${a.name}${hit?', com programação':''}" aria-pressed="${selected===d}">${d}</button>`)
  }
  $('grid').innerHTML=cells.join('');
  $('grid').querySelectorAll('button').forEach(b=>b.onclick=()=> {
    selected=selected===+b.dataset.day?null:+b.dataset.day;
    render()
  }
  );
  agenda()
}
$('prev').onclick=()=> {
  if(m>0) {
    m--;
    selected=null;
    render()
  }
}
;
$('next').onclick=()=> {
  if(m<5) {
    m++;
    selected=null;
    render()
  }
}
;
$('all').onclick=()=> {
  let s=$('semester');
  s.hidden=!s.hidden;
  $('all').textContent=s.hidden?'Ver semestre completo':'Ocultar semestre completo';
  if(!s.hidden) {
    s.innerHTML='<h2>Janeiro a junho</h2>'+data.map((a,i)=>`<h3 class="allmonth">${a.name}</h3>${a.theme?`<div class="muted">${a.theme}</div>`:''}${a.events.map(e=>item(e,i)).join('')}`).join('');
    s.scrollIntoView( {
      behavior:'smooth',block:'start'
    }
    )
  }
}
;
// Um único botão: assinatura no iOS e arquivo completo nos demais aparelhos.
// Download de ICS não equivale a importação automática no Google Agenda.
function isAppleMobile(device = navigator) {
  return /iPhone|iPad|iPod/i.test(device.userAgent || '') ||
    (device.platform === 'MacIntel' && device.maxTouchPoints > 1);
}

function calendarStatus(message) {
  let status = $('calendarStatus');
  if (!status) {
    status = document.createElement('p');
    status.id = 'calendarStatus';
    status.className = 'notice';
    status.setAttribute('role', 'status');
    $('ics').closest('.toolbar').insertAdjacentElement('afterend', status);
  }
  status.textContent = message;
}

function isAndroid(device = navigator) {
  return device.userAgentData?.platform === 'Android' ||
    /Android/i.test(device.userAgent || '');
}

function showAndroidCalendarHelp() {
  let dialog = $('androidCalendarHelp');
  if (dialog) {
    if (!dialog.open) dialog.showModal();
    return;
  }

  dialog = document.createElement('dialog');
  dialog.id = 'androidCalendarHelp';
  dialog.className = 'panel';
  dialog.setAttribute('aria-labelledby', 'androidCalendarHelpTitle');
  dialog.style.cssText = 'width:calc(100% - 32px);max-width:540px;max-height:85vh;margin:auto;overflow:auto;color:inherit;font:inherit';

  const title = document.createElement('h3');
  title.id = 'androidCalendarHelpTitle';
  title.textContent = 'Como adicionar os eventos';
  dialog.appendChild(title);

  const paragraphs = [
    'O download foi solicitado. Abra o arquivo agenda_verbo_da_vida_2027.ics na pasta Downloads do celular.',
    'Se aparecer um aplicativo de calendário compatível, escolha-o e confirme a importação dos eventos.',
    'Se você usa o Google Agenda e ele não abrir o arquivo, importe pelo computador: Configurações → Importar e exportar → Importar. Use a mesma conta Google do celular.',
    'Se o arquivo não baixar dentro do WhatsApp ou Instagram, abra este site no Chrome e toque novamente em Adicionar à agenda.',
    'Eventos importados são uma cópia e não recebem alterações futuras automaticamente.'
  ];
  for (const message of paragraphs) {
    const paragraph = document.createElement('p');
    paragraph.textContent = message;
    dialog.appendChild(paragraph);
  }

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'primary wide';
  close.textContent = 'Entendi';
  close.autofocus = true;
  close.onclick = () => dialog.close();
  dialog.appendChild(close);
  dialog.addEventListener('close', () => $('ics').focus());
  document.body.appendChild(dialog);

  // Navegadores antigos recebem as mesmas instruções em um aviso nativo.
  if (typeof dialog.showModal !== 'function') {
    dialog.remove();
    window.alert(paragraphs.join('\n\n'));
    return;
  }
  dialog.showModal();
}

function addCalendar() {
  const feed = new URL('agenda_verbo_da_vida_2027.ics', window.location.href);

  if (isAppleMobile()) {
    if (!/^https?:$/.test(feed.protocol)) {
      calendarStatus('Para assinar a agenda, abra o site publicado no Safari.');
      return;
    }
    calendarStatus('Confirme a assinatura no Calendário. Se não abrir, acesse este site pelo Safari.');
    window.location.assign(feed.href.replace(/^https?:/, 'webcal:'));
    return;
  }

  const link = document.createElement('a');
  link.href = feed.href;
  link.download = 'agenda_verbo_da_vida_2027.ics';
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (isAndroid()) {
    showAndroidCalendarHelp();
    return;
  }
  calendarStatus('Download solicitado: abra o arquivo .ics em uma agenda compatível para importar o semestre. No Google Agenda, a importação do arquivo é feita pelo computador. Esta cópia não recebe alterações futuras automaticamente.');
}

$('ics').onclick = addCalendar;
render();
