const people = ['Alba R.', 'Bruno S.', 'Clara M.', 'Dani P.', 'Elena L.', 'Félix C.'];
const week = ['MMMMTLL','TTLLMMM','LLMMTTT','NLLTTNN','TVTLLMM','LNNNNLT'];
const actual = ['MMVMTLL', 'TTMLMMM', ...week.slice(2)];
const days = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'];
let mode = 0, selected = 2;
const byId = id => document.getElementById(id);
const table = document.createElement('table');
table.setAttribute('aria-label', 'Turnos semanales del equipo');
const topRow = table.createTHead().insertRow();
function heading(row, value, scope) {
  const th = document.createElement('th');
  th.scope = scope;
  th.textContent = value;
  row.append(th);
  return th;
}
heading(topRow,'Persona','col');
const selectors = days.map((name,i)=>{
  const button = document.createElement('button');
  button.setAttribute('aria-label', name+' '+(5+i));
  button.innerHTML = name.slice(0,2)+'<br><b>'+(5+i)+'</b>';
  button.onclick = ()=>{selected=i; render()};
  heading(topRow,'','col').append(button);
  return button;
});
const body = table.createTBody();
byId('grid').append(table);
const modes = document.querySelectorAll('[data-mode]');
modes.forEach(button => button.onclick = ()=>{
  mode=Number(button.dataset.mode);
  selected=2;
  render();
});
const names = {M:'Mañana',T:'Tarde',N:'Noche',V:'Vacaciones',L:'Libre'};
function render(){
  const schedule = mode ? actual : week;
  selectors.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
  modes.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)));
  body.replaceChildren();
  people.forEach((person,r)=>{
    const row = body.insertRow();
    heading(row,person,'row');
    [...schedule[r]].forEach((code,d)=>{
      const cell = row.insertCell();
      const mark = document.createElement('span');
      mark.textContent=code;
      mark.className=code+(code!==week[r][d]?' changed':'');
      mark.setAttribute('aria-label',names[code]);
      cell.append(mark);
      if(d===selected)cell.className='selected';
      cell.onclick=()=>{selected=d;render()};
    });
  });
  const count = code=>schedule.filter(s=>s[selected]===code).length;
  byId('day').textContent=days[selected]+' '+(5+selected);
  byId('counts').textContent=['M','T','N'].map(code=>count(code)+' '+names[code].toLowerCase()).join('  ·  ');
  byId('story').textContent=selected===2
    ? mode ? 'Alba está de vacaciones. Bruno cubre su mañana y se mantienen dos personas en ese turno.' : 'Alba y Clara tienen turno de mañana. Elige «Real» para ver quién sustituye a Alba.'
    : 'De servicio hoy: '+people.filter((_,r)=>'MTN'.includes(schedule[r][selected])).join(', ');
}
render();
byId('share').onclick=async()=>{
  const url = document.querySelector('link[rel=canonical]').href;
  try {
    await navigator.clipboard.writeText(url);
    const label=byId('share').querySelector('span');
    label.textContent='Enlace copiado';
    setTimeout(()=>label.textContent='Copiar enlace',2400);
  } catch {window.prompt('Copia este enlace',url)}
};
