const modules = [
["Conoce tu diapasón","Notas naturales, cuerdas al aire y referencias en 6ª y 5ª cuerda.","Localiza E, A, D, G, B y E. Aprende a encontrar A y E sin contar desde el principio."],
["Técnica y ritmo","Postura, pulsación alternada y metrónomo.","Toca con sonido limpio. Alterna púa abajo/arriba y mantén el pulso a tempo lento."],
["Pentatónica menor","La escala esencial para empezar a improvisar.","Aprende A–C–D–E–G y la caja clásica de La menor en los trastes 5–8."],
["Cinco posiciones","Conecta las cajas y comprende la pentatónica mayor.","No memorices dibujos aislados: localiza las tónicas y enlaza posiciones."],
["Blues de 12 compases","Entiende I–IV–V y los acordes dominantes.","En La: A7 (4 compases), D7 (2), A7 (2), E7, D7, A7, E7."],
["Triadas en cuerdas 2–3–4","Construye acordes pequeños y útiles por el mástil.","Compara A mayor y A menor. La tercera cambia de C# a C."],
["Inversiones","Estado fundamental, primera y segunda inversión.","Reconoce qué nota queda en el bajo y conecta las formas con movimientos mínimos."],
["Triadas + pentatónica","Convierte escalas y acordes en frases musicales.","Toca triada → lick → triada. Resuelve frases sobre notas del acorde."],
["Lenguaje blues","Bends, vibrato, slides, ligados y blue note.","Añade Eb a A–C–D–E–G y aprende a usarlo como tensión, no como nota de reposo."],
["Rock y riffs","Power chords, palm muting y control dinámico.","Practica riffs sencillos con precisión rítmica y cambios limpios."],
["Teoría y arpegios","Intervalos, escala mayor, menor y acordes de séptima.","Relaciona fórmulas con sonidos y encuentra las notas de A7, D7 y E7."],
["Improvisación y repertorio","Une técnica, armonía, fraseo y canciones.","Crea frases con principio y final, dejando espacio y escuchando la progresión."]
];
const details = [
{goal:"Orientarte en el mástil sin depender de memorizar todos los trastes.",concept:"Afinación estándar: 6ª E · 5ª A · 4ª D · 3ª G · 2ª B · 1ª E. Una octava son 12 semitonos. En 6ª y 5ª cuerda, la forma habitual salta una cuerda y avanza dos trastes: 6ª traste 5 (A) → 4ª traste 7 (A).",tasks:["Di en voz alta las notas de las cuerdas al aire.","Encuentra A en la 6ª cuerda (traste 5) y E en la 5ª (traste 7).","Toca A en la 6ª cuerda, traste 5; después A en la 4ª cuerda, traste 7. Escucha cómo es la misma nota más aguda. Repite con E: 5ª cuerda, traste 7 → 3ª cuerda, traste 9."],time:"2 min: cuerdas al aire · 3 min: notas en 6ª/5ª · 3 min: octavas · 2 min: repaso sin mirar."},
{goal:"Conseguir un ataque uniforme y mantener el pulso.",concept:"La púa alternada mantiene el movimiento económico: abajo–arriba. Empieza despacio y prioriza limpieza.",tasks:["Toca una cuerda al aire con negras a 60 BPM.","Haz cuatro pulsos abajo y cuatro arriba.","Alterna abajo/arriba sin acelerar; cambia de cuerda manteniendo el pulso."],time:"2 min: manos relajadas · 3 min: púa alternada · 3 min: cambio de cuerda · 2 min: tocar con metrónomo."},
{goal:"Aprender una escala real y usarla en una primera frase.",concept:"A pentatónica menor: A–C–D–E–G. Fórmula: 1–♭3–4–5–♭7. Caja principal en trastes 5–8.",tasks:["Toca la caja de A menor subiendo y bajando lentamente.","Di el nombre de cada nota al tocarla.","Improvisa tres frases cortas y termina cada una en A."],time:"2 min: calentamiento · 3 min: caja lenta · 3 min: frases de 2 compases · 2 min: resolver en A."},
{goal:"Moverte por el mástil sin quedarte atrapado en una caja.",concept:"Las cinco posiciones son zonas conectadas de la misma escala. Las notas no cambian: cambia dónde quedan bajo tus dedos.",tasks:["Encuentra la tónica A en cada posición.","Conecta dos posiciones con una frase de tres notas.","Toca la pentatónica mayor y escucha su carácter distinto."],time:"2 min: repaso caja 1 · 3 min: posición vecina · 3 min: conexión · 2 min: escuchar mayor/menor."},
{goal:"Comprender el blues como una progresión, no como una caja de acordes.",concept:"En blues de 12 compases en A: | A7 | A7 | A7 | A7 | D7 | D7 | A7 | A7 | E7 | D7 | A7 | E7 |. I=A, IV=D, V=E.",tasks:["Cuenta 1–2–3–4 durante cada compás.","Toca A7 durante cuatro compases; cambia a D7 en el quinto.","Sigue la forma completa sin parar, aunque simplifiques los acordes."],time:"2 min: contar 4/4 · 3 min: A7 y D7 · 3 min: forma de 12 compases · 2 min: cantar los cambios."},
{goal:"Ver acordes dentro del mástil y relacionarlos con las escalas.",concept:"Triada A mayor en cuerdas D-G-B: 7–6–5 (A–C#–E). A menor: 7–5–5 (A–C–E).",tasks:["Toca las tres notas simultáneamente.","Arpegia cuerda por cuerda y nombra A, C# y E.","Cambia a A menor y escucha cómo cambia la tercera."],time:"2 min: recordar notas · 3 min: A mayor · 3 min: A menor · 2 min: alternar mayor/menor."},
{goal:"Encontrar distintas voces del mismo acorde sin saltos innecesarios.",concept:"Una inversión cambia qué nota del acorde queda como nota más grave. El acorde sigue siendo el mismo, pero su color y conducción cambian.",tasks:["Identifica A–C#–E en la forma aprendida.","Reordena las notas como C#–E–A y E–A–C#.","Compara el sonido de las tres disposiciones."],time:"2 min: triada base · 3 min: primera inversión · 3 min: segunda inversión · 2 min: comparar."},
{goal:"Crear frases que suenen a armonía y no a escala corrida.",concept:"Sobre A7, apunta a A, C# y G. Usa A pentatónica menor como vocabulario y escucha la fricción C/C#.",tasks:["Toca la triada A7.","Añade un lick de A menor pentatónica.","Termina en A, C# o G y escucha cómo descansa sobre A7."],time:"2 min: triada · 3 min: lick · 3 min: triada→lick→triada · 2 min: grabarte y escuchar."},
{goal:"Dar voz y carácter a las notas.",concept:"La blue note de A es Eb (♭5). Funciona como tensión entre D y E; el bend, vibrato y slide aportan expresión.",tasks:["Desliza de D a Eb y resuelve en E.","Haz un bend lento y afina escuchando la nota objetivo.","Sostén una nota y aplica vibrato controlado."],time:"2 min: notas objetivo · 3 min: slides · 3 min: bends/vibrato · 2 min: frase expresiva."},
{goal:"Construir riffs sólidos con control de ruido y dinámica.",concept:"Los power chords suelen usar fundamental y quinta. El palm muting controla la duración y el ataque de las cuerdas graves.",tasks:["Practica cambios entre E5, A5 y D5.","Apoya ligeramente el canto de la mano derecha cerca del puente.","Alterna palm mute y acordes abiertos sin perder el tempo."],time:"2 min: calentamiento · 3 min: cambios · 3 min: palm mute · 2 min: riff sencillo."},
{goal:"Entender qué notas forman los acordes y por qué funcionan.",concept:"Un acorde dominante 7 contiene 1–3–5–♭7. A7=A–C#–E–G; D7=D–F#–A–C; E7=E–G#–B–D.",tasks:["Di las notas de A7, D7 y E7.","Localiza sus fundamentales en 6ª y 5ª cuerda.","Arpegia las notas sobre una base lenta."],time:"2 min: repaso intervalos · 3 min: fórmulas · 3 min: arpegios · 2 min: aplicar al blues."},
{goal:"Improvisar con intención y aplicar lo aprendido a canciones.",concept:"Una buena frase tiene dirección, espacio y resolución. No hace falta tocar muchas notas: importa dónde empiezas y dónde terminas.",tasks:["Improvisa dos compases y deja dos compases de silencio.","Responde a tu propia frase con un motivo parecido.","Graba una vuelta de blues y escucha si sigues los cambios."],time:"2 min: elegir tonalidad · 3 min: motivo · 3 min: pregunta/respuesta · 2 min: escuchar y anotar."}
];
let completed = JSON.parse(localStorage.getItem("guitarLabCompleted")||"[]");
let selected = 0;
const $ = s=>document.querySelector(s);
function save(){localStorage.setItem("guitarLabCompleted",JSON.stringify(completed));renderProgress();renderRoadmap();renderLessonList();}
function renderProgress(){let pct=Math.round(completed.length/12*100);$("#progressPercent").textContent=pct+"%";$("#progressBar").style.width=pct+"%";$("#completedCount").textContent=completed.length+" de 12 módulos completados";let next=modules.findIndex((m,i)=>!completed.includes(i));if(next<0)next=11;$("#nextTitle").textContent=`Semana ${String(next+1).padStart(2,"0")} · ${modules[next][0]}`;$("#nextDescription").textContent=modules[next][1];$("#streakLabel").textContent=completed.length?`${completed.length}/12 etapas`:"A tu ritmo";$("#continueButton").onclick=()=>{selected=next;renderLessonList();renderLesson();document.querySelector("#lecciones").scrollIntoView({behavior:"smooth"});}}
function renderRoadmap(){ $("#roadmap").innerHTML=modules.map((m,i)=>`<article class="road-card ${completed.includes(i)?"done":""} ${i===modules.findIndex((x,j)=>!completed.includes(j))?"current":""}" data-i="${i}"><div class="road-top"><span>${String(i+1).padStart(2,"0")}</span><span>${completed.includes(i)?"✓":"↗"}</span></div><h3>${m[0]}</h3><p>${m[1]}</p><div class="road-status">${completed.includes(i)?"COMPLETADO":"VER LECCIÓN"}</div></article>`).join("");document.querySelectorAll(".road-card").forEach(el=>el.onclick=()=>{selected=+el.dataset.i;renderLessonList();renderLesson();document.querySelector("#lecciones").scrollIntoView({behavior:"smooth"});});}
function renderLessonList(){$("#lessonList").innerHTML=modules.map((m,i)=>`<button class="lesson-select ${i===selected?"selected":""}" data-i="${i}"><span class="lesson-num">${completed.includes(i)?"✓":String(i+1).padStart(2,"0")}</span><span><b>${m[0]}</b><small>Semana ${i+1}</small></span></button>`).join("");document.querySelectorAll(".lesson-select").forEach(el=>el.onclick=()=>{selected=+el.dataset.i;renderLessonList();renderLesson();});}

function lessonGraphic(index){
 const wrap=(title,body,caption="")=>`<div class="lesson-visual"><div class="lesson-visual-head"><span class="eyebrow">${title}</span><span class="visual-caption">${caption}</span></div><div class="lesson-svg-wrap">${body}</div></div>`;
 const svgBoard=(from,to,marks,aria)=>{
  const W=850,L=82,R=820,T=42,B=292,dx=(R-L)/(to-from+1),ys=Array.from({length:6},(_,i)=>T+i*(B-T)/5);
  let s=`<svg viewBox="0 0 850 370" role="img" aria-label="${aria}. Primera cuerda e arriba y sexta cuerda E abajo."><rect x="${L}" y="${T}" width="${R-L}" height="${B-T}" rx="6" fill="#49382d" stroke="#a98a68"/>`;
  for(let f=from;f<=to+1;f++){let x=L+(f-from)*dx;s+=`<line x1="${x}" y1="${T}" x2="${x}" y2="${B}" stroke="#c6b8a5" stroke-width="${f===from?4:1.6}"/>`;}
  for(let f=from;f<=to;f++){let x=L+(f-from+.5)*dx;s+=`<text x="${x}" y="28" text-anchor="middle" fill="#aeb6bf" font-size="12">${f}</text>`;}
  const strings=["1ª e","2ª B","3ª G","4ª D","5ª A","6ª E"];
  ys.forEach((y,i)=>{s+=`<line x1="${L}" y1="${y}" x2="${R}" y2="${y}" stroke="#d7c8b3" stroke-width="${1.2+i*.22}"/><text x="12" y="${y+4}" fill="#e9e3d9" font-size="13">${strings[i]}</text>`;});
  marks.forEach(m=>{if(m.f<from||m.f>to)return;const x=L+(m.f-from+.5)*dx,y=ys[5-m.s],c=m.kind==="root"?"#e5a84b":m.kind==="blue"?"#e46d58":m.kind==="chord"?"#83b5ee":"#5cc7b1";s+=`<circle cx="${x}" cy="${y}" r="14" fill="${c}" stroke="#17191e" stroke-width="2"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="#15191e">${m.n}</text>`;});
  s+=`<text x="${(L+R)/2}" y="340" text-anchor="middle" fill="#aeb6bf" font-size="12">ARRIBA: 1ª e (aguda)  ·  ABAJO: 6ª E (grave)</text>`;
  return s+"</svg>";
 };
 const notesOn=(from,to,allowed,roots=[],blue=[])=>{
  const open=[40,45,50,55,59,64],names=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],out=[];
  for(let st=0;st<6;st++)for(let f=from;f<=to;f++){const n=(open[st]+f)%12;if(allowed.includes(names[n]))out.push({s:st,f,n:blue.includes(names[n])?"Eb":names[n],kind:roots.includes(names[n])?"root":blue.includes(names[n])?"blue":"scale"});}
  return out;
 };
 const mini=(heading,items)=>`<svg viewBox="0 0 760 235" role="img" aria-label="${heading}"><text x="25" y="30" fill="#aeb6bf" font-size="14">${heading}</text>${items.map((it,i)=>`<g><rect x="${25+i*145}" y="55" width="125" height="115" rx="9" fill="#252c34" stroke="#46505b"/><text x="${87+i*145}" y="98" text-anchor="middle" fill="#e5a84b" font-size="25" font-weight="700">${it[0]}</text><text x="${87+i*145}" y="128" text-anchor="middle" fill="#f2f0e9" font-size="13">${it[1]}</text><text x="${87+i*145}" y="150" text-anchor="middle" fill="#aeb6bf" font-size="10">${it[2]||""}</text></g>`).join("")}</svg>`;
 const pent=["A","C","D","E","G"],roots=["A"];
 if(index===0){
  const marks=[{s:0,f:5,n:"A",kind:"root"},{s:2,f:7,n:"A",kind:"scale"},{s:1,f:7,n:"E",kind:"root"},{s:3,f:9,n:"E",kind:"scale"}];
  return wrap("OCTAVAS EN EL DIAPASÓN",svgBoard(4,10,marks,"Octavas: A en sexta cuerda traste 5 y cuarta cuerda traste 7; E en quinta cuerda traste 7 y tercera cuerda traste 9"),"Misma nota, 12 semitonos más aguda");
 }
 if(index===1){
  const arrows=["↓","↑","↓","↑","↓","↑","↓","↑"];
  const body=`<svg viewBox="0 0 760 245" role="img" aria-label="Secuencia de púa alternada"><text x="28" y="30" fill="#aeb6bf" font-size="14">UN ATAQUE POR PULSO · NEGRAS A 60 BPM</text>${arrows.map((v,i)=>`<g><circle cx="${65+i*90}" cy="110" r="29" fill="#252c34" stroke="#46505b"/><text x="${65+i*90}" y="121" text-anchor="middle" font-size="32" fill="${i%2?"#5cc7b1":"#e5a84b"}">${v}</text><text x="${65+i*90}" y="166" text-anchor="middle" font-size="12" fill="#aeb6bf">${i+1}</text></g>`).join("")}<path d="M65 194H695" stroke="#5cc7b1" stroke-width="3"/><text x="380" y="230" text-anchor="middle" fill="#aeb6bf" font-size="13">Abajo · arriba · abajo · arriba, sin detener la mano</text></svg>`;
  return wrap("PATRÓN DE PÚA ALTERNADA",body,"La flecha indica el sentido de la púa");
 }
 if(index===2){
  return wrap("LA MENOR PENTATÓNICA · CAJA 1",svgBoard(5,8,notesOn(5,8,pent,roots),"Notas de la pentatónica menor de A entre trastes 5 y 8"),"A–C–D–E–G · tónicas en ámbar");
 }
 if(index===3){
  return wrap("MAPA COMPLETO DE LA PENTATÓNICA MENOR",svgBoard(0,17,notesOn(0,17,pent,roots),"Mapa de todas las notas de A menor pentatónica desde traste cero hasta diecisiete"),"Sigue las tónicas A; después estudiaremos las cinco zonas conectadas");
 }
 if(index===4){
  const bars=["A7","A7","A7","A7","D7","D7","A7","A7","E7","D7","A7","E7"];
  const body=`<svg viewBox="0 0 760 270" role="img" aria-label="Blues de doce compases en La"><text x="25" y="28" fill="#aeb6bf" font-size="14">12 COMPASES · 4 TIEMPOS POR COMPÁS</text>${bars.map((v,i)=>{const x=25+(i%6)*120,y=48+Math.floor(i/6)*92,c=v==="A7"?"#e5a84b":v==="D7"?"#5cc7b1":"#e46d58";return `<g><rect x="${x}" y="${y}" width="105" height="67" rx="7" fill="#252c34" stroke="${c}" stroke-width="2"/><text x="${x+52}" y="${y+29}" text-anchor="middle" fill="#f2f0e9" font-size="22" font-weight="700">${v}</text><text x="${x+52}" y="${y+51}" text-anchor="middle" fill="#aeb6bf" font-size="11">${i+1}</text></g>`;}).join("")}<text x="380" y="251" text-anchor="middle" fill="#aeb6bf" font-size="12">I = A7 · IV = D7 · V = E7</text></svg>`;
  return wrap("ESTRUCTURA DEL BLUES",body,"Lee de izquierda a derecha y luego baja a la segunda fila");
 }
 if(index===5){
  const major=[{s:2,f:7,n:"A",kind:"root"},{s:3,f:6,n:"C#",kind:"chord"},{s:4,f:5,n:"E",kind:"chord"}];
  const minor=[{s:2,f:7,n:"A",kind:"root"},{s:3,f:5,n:"C",kind:"chord"},{s:4,f:5,n:"E",kind:"chord"}];
  const body=svgBoard(4,9,major,"Triada A mayor: cuarta cuerda traste 7 A, tercera cuerda traste 6 C sostenido, segunda cuerda traste 5 E")+svgBoard(4,9,minor,"Triada A menor: cuarta cuerda traste 7 A, tercera cuerda traste 5 C, segunda cuerda traste 5 E");
  return wrap("COMPARA LA MAYOR Y LA MENOR · CUERDAS 4–3–2",body,"A mayor: 7–6–5 · A menor: 7–5–5 · solo cambia la tercera");
 }
 if(index===6){
  const root=[{s:2,f:7,n:"A",kind:"root"},{s:3,f:6,n:"C#",kind:"chord"},{s:4,f:5,n:"E",kind:"chord"}];
  const first=[{s:2,f:11,n:"C#",kind:"chord"},{s:3,f:9,n:"E",kind:"chord"},{s:4,f:10,n:"A",kind:"root"}];
  const second=[{s:2,f:14,n:"E",kind:"chord"},{s:3,f:14,n:"A",kind:"root"},{s:4,f:14,n:"C#",kind:"chord"}];
  const body=svgBoard(4,16,root,"A mayor en posición fundamental sobre cuerdas 4 3 y 2")+svgBoard(8,16,first,"A mayor primera inversión C sostenido E A sobre cuerdas 4 3 y 2")+svgBoard(12,16,second,"A mayor segunda inversión E A C sostenido sobre cuerdas 4 3 y 2");
  return wrap("TRES INVERSIONES DE A MAYOR · CUERDAS 4–3–2",body,"Fundamental: A–C#–E · 1ª inversión: C#–E–A · 2ª inversión: E–A–C#");
 }
 if(index===7){
  const marks=[{s:2,f:7,n:"A",kind:"root"},{s:3,f:6,n:"C#",kind:"chord"},{s:4,f:5,n:"E",kind:"chord"},{s:3,f:5,n:"C",kind:"scale"},{s:2,f:5,n:"G",kind:"chord"},{s:4,f:8,n:"G",kind:"chord"}];
  return wrap("A7 Y PENTATÓNICA MENOR EN LA MISMA ZONA",svgBoard(4,9,marks,"Notas de acorde A7 A C sostenido y G junto a notas de A menor pentatónica"),"Ámbar = raíz A · azul = notas objetivo del acorde · verde = color de escala");
 }
 if(index===8){
  return wrap("LA MENOR BLUES · AÑADIMOS Eb",svgBoard(5,8,notesOn(5,8,["A","C","D","E","G","D#"],roots,["D#"]),"Pentatónica menor de A con blue note D sostenido o E bemol destacada"),"Eb (D#) es la blue note: tensión entre D y E");
 }
 if(index===9){
  const marks=[{s:0,f:12,n:"E",kind:"root"},{s:1,f:14,n:"B",kind:"chord"},{s:1,f:12,n:"A",kind:"root"},{s:2,f:14,n:"E",kind:"chord"},{s:2,f:12,n:"D",kind:"root"},{s:3,f:14,n:"A",kind:"chord"}];
  return wrap("POWER CHORDS · FUNDAMENTAL Y QUINTA",svgBoard(11,15,marks,"Formas móviles de E5 A5 y D5 en el traste 12 y 14"),"Cada quinta está en la cuerda contigua más aguda, dos trastes por encima");
 }
 if(index===10){
  const body=mini("ACORDES DOMINANTES · 1–3–5–♭7",[["A7","A · C# · E · G","La dominante"],["D7","D · F# · A · C","Re dominante"],["E7","E · G# · B · D","Mi dominante"]]);
  return wrap("NOTAS QUE FORMAN LOS ACORDES",body,"Identifica la fundamental y después la tercera, quinta y séptima menor");
 }
 const body=`<svg viewBox="0 0 760 245" role="img" aria-label="Frase musical con pregunta silencio y respuesta"><text x="28" y="30" fill="#aeb6bf" font-size="14">CONSTRUYE UNA IDEA MUSICAL</text><path d="M55 135Q120 45 205 125T355 115" fill="none" stroke="#5cc7b1" stroke-width="5"/><path d="M380 115H470" stroke="#aeb6bf" stroke-width="2" stroke-dasharray="6 7"/><path d="M500 145Q585 190 705 85" fill="none" stroke="#e5a84b" stroke-width="5"/><text x="130" y="190" fill="#5cc7b1" font-size="15">PREGUNTA</text><text x="400" y="190" fill="#aeb6bf" font-size="15">SILENCIO</text><text x="585" y="220" fill="#e5a84b" font-size="15">RESPUESTA</text></svg>`;
 return wrap("PREGUNTA Y RESPUESTA",body,"Toca una frase breve, deja espacio y contesta con una variación");
}

function renderLesson(){let m=modules[selected],d=details[selected],done=completed.includes(selected);$("#lessonDetail").innerHTML=`<span class="eyebrow">SEMANA ${String(selected+1).padStart(2,"0")} · LECCIÓN ${selected+1}</span><h2>${m[0]}</h2><p>${m[1]}</p>${lessonGraphic(selected)}<div class="lesson-columns"><div class="mini-card"><h3>🎯 Objetivo</h3><p>${d.goal}</p><h3>Concepto clave</h3><p>${d.concept}</p></div><div class="mini-card"><h3>Tu práctica de hoy</h3><ul>${d.tasks.map(t=>`<li>${t}</li>`).join("")}</ul></div></div><div class="practice-strip"><b>⏱ Sesión de 10 minutos</b><p>${d.time}</p></div><button class="complete-btn ${done?"completed":""}" id="markComplete">${done?"✓ Lección completada · Marcar como pendiente":"Marcar lección como completada"}</button>`;$("#markComplete").onclick=()=>{completed=done?completed.filter(x=>x!==selected):[...completed,selected];save();renderLesson();};}
const noteNames=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];const openMidi=[40,45,50,55,59,64];const intervals={minorPent:[0,3,5,7,10],majorPent:[0,2,4,7,9],blues:[0,3,5,6,7,10],major:[0,2,4,5,7,9,11]};const formulas={minorPent:"1 · ♭3 · 4 · 5 · ♭7",majorPent:"1 · 2 · 3 · 5 · 6",blues:"1 · ♭3 · 4 · ♭5 · 5 · ♭7",major:"1 · 2 · 3 · 4 · 5 · 6 · 7"};
function renderFretboard(){let key=$("#keySelect").value,scale=$("#scaleSelect").value,range=+$("#fretRange").value,root=noteNames.indexOf(key),ints=intervals[scale],set=ints.map(x=>(root+x)%12),svgW=900, left=48, right=870, top=38, bottom=285, step=(right-left)/range;let s=`<svg class="fret-svg" viewBox="0 0 ${svgW} 330" role="img" aria-label="Diapasón con notas de ${key} ${scale}"><defs><linearGradient id="wood" x2="0" y2="1"><stop stop-color="#765239"/><stop offset="1" stop-color="#3c2b23"/></linearGradient></defs><rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}" rx="5" fill="url(#wood)" stroke="#b48b60"/>`;
for(let f=0;f<=range;f++){let x=left+f*step;s+=`<line x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" stroke="${f===0?"#ded6c6":"#b9b1a2"}" stroke-width="${f===0?5:1.5}"/><text x="${x+step/2}" y="22" text-anchor="middle" fill="#aeb4bd" font-size="11">${f}</text>`;}
for(let st=0;st<6;st++){let row=5-st,y=top+row*(bottom-top)/5;s+=`<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#d4c7b2" stroke-width="${1+row*.25}"/><text x="10" y="${y+4}" fill="#d6d0c6" font-size="12">${["e","B","G","D","A","E"][row]}</text>`;}
for(let st=0;st<6;st++)for(let f=0;f<=range;f++){let n=(openMidi[st]+f)%12;if(!set.includes(n))continue;let x=left+(f+.5)*step,y=top+(5-st)*(bottom-top)/5,rootNote=n===root,blue=scale==="blues"&&n===(root+6)%12;s+=`<circle cx="${x}" cy="${y}" r="${rootNote?12:9}" fill="${rootNote?"#e5a84b":blue?"#e46d58":"#5cc7b1"}" stroke="#15191e" stroke-width="1.5"/><text x="${x}" y="${y+3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="#15191e">${noteNames[n]}</text>`;}
s+=`</svg>`;$("#fretboard").innerHTML=s;$("#scaleFormula").textContent=formulas[scale];$("#scaleNotes").textContent=set.map(n=>noteNames[n]).join(" · ");}
["#keySelect","#scaleSelect","#fretRange"].forEach(sel=>$(sel).addEventListener("change",renderFretboard));
$("#resetProgress").onclick=()=>{if(confirm("¿Reiniciar el progreso de las 12 etapas?")){completed=[];save();renderLesson();}};
$("#menuToggle").onclick=()=>$("#mainNav").classList.toggle("open");document.querySelectorAll("#mainNav a").forEach(a=>a.onclick=()=>$("#mainNav").classList.remove("open"));
renderProgress();renderRoadmap();renderLessonList();renderLesson();renderFretboard();


// Herramientas de práctica diaria: temporizador, metrónomo y diario local.
(()=>{
 const $=s=>document.querySelector(s); if(!$('#timerDisplay')) return;
 let remaining=600,timer=null,metro=null,audio=null,tempo=60;
 const fmt=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
 const draw=()=>{$('#timerDisplay').textContent=fmt(remaining);$('#timerBar').style.width=((600-remaining)/600*100)+'%';};
 $('#timerStart').onclick=()=>{if(timer){clearInterval(timer);timer=null;$('#timerStart').textContent='▶ Continuar';$('#sessionState').textContent='EN PAUSA';return;}if(remaining===0)remaining=600;$('#timerStart').textContent='Ⅱ Pausar';$('#sessionState').textContent='SESIÓN EN CURSO';timer=setInterval(()=>{remaining=Math.max(0,remaining-1);draw();if(!remaining){clearInterval(timer);timer=null;$('#timerStart').textContent='✓ Sesión terminada';$('#sessionState').textContent='¡BUEN TRABAJO!';}},1000);};
 $('#timerReset').onclick=()=>{clearInterval(timer);timer=null;remaining=600;draw();$('#timerStart').textContent='▶ Empezar';$('#sessionState').textContent='LISTO PARA EMPEZAR';};
 const setTempo=v=>{tempo=Math.max(40,Math.min(180,v));$('#tempoValue').textContent=tempo;$('#tempoSlider').value=tempo;if(metro){clearInterval(metro);metro=setInterval(tick,60000/tempo);}};
 const tick=()=>{try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=880;g.gain.value=.07;o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.055);}catch(e){}const l=$('#beatLamp');l.classList.add('flash');setTimeout(()=>l.classList.remove('flash'),100);};
 $('#tempoDown').onclick=()=>setTempo(tempo-5);$('#tempoUp').onclick=()=>setTempo(tempo+5);$('#tempoSlider').oninput=e=>setTempo(+e.target.value);
 $('#metroToggle').onclick=()=>{if(metro){clearInterval(metro);metro=null;$('#metroToggle').textContent='▶ Iniciar pulso';}else{tick();metro=setInterval(tick,60000/tempo);$('#metroToggle').textContent='Ⅱ Detener pulso';}};
 const key='guitarLabPracticeNote';const prior=localStorage.getItem(key)||'';$('#practiceNote').value=prior;if(prior)$('#recentNote').textContent='Última nota guardada: '+prior;
 $('#saveNote').onclick=()=>{const v=$('#practiceNote').value.trim();localStorage.setItem(key,v);$('#noteSaved').textContent='Guardado ✓';$('#recentNote').textContent=v?'Última nota guardada: '+v:'';};draw();
})();
