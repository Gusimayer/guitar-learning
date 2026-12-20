/* Guitar Lab · motor musical de diagramas
 * Afinación estándar E2-A2-D3-G3-B3-E4. Cálculo por semitonos; nunca se escriben
 * notas a mano en posiciones de diapasón. Orientación visual: e aguda arriba, E grave abajo.
 */
(() => {
  'use strict';
  const PC = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  const OPEN = [40,45,50,55,59,64]; // índice 0 = sexta cuerda grave
  const STRINGS_TOP = ['e','B','G','D','A','E'];
  const pc = n => ((n % 12) + 12) % 12;
  const note = (stringIndex, fret) => PC[pc(OPEN[stringIndex] + fret)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const P = { A:9, B:11, C:0, Cs:1, D:2, Ds:3, E:4, F:5, Fs:6, G:7, Gs:8 };
  const SCALE = {
    aMinorPent:[9,0,2,4,7],
    aBlues:[9,0,2,3,4,7],
    aMajorPent:[9,11,1,4,6],
    cMajorPent:[0,2,4,7,9],
    aMajor:[9,11,1,2,4,6,8],
    aMinor:[9,11,0,2,4,5,7],
    cMajor:[0,2,4,5,7,9,11]
  };
  const CHORDS = {
    Em:{frets:[0,2,2,0,0,0],fingers:[0,2,3,0,0,0],pcs:[4,7,11]},
    Am:{frets:[-1,0,2,2,1,0],fingers:[0,0,2,3,1,0],pcs:[9,0,4]},
    E:{frets:[0,2,2,1,0,0],fingers:[0,2,3,1,0,0],pcs:[4,8,11]},
    A:{frets:[-1,0,2,2,2,0],fingers:[0,0,1,2,3,0],pcs:[9,1,4]},
    D:{frets:[-1,-1,0,2,3,2],fingers:[0,0,0,1,3,2],pcs:[2,6,9]},
    G:{frets:[3,2,0,0,0,3],fingers:[2,1,0,0,0,3],pcs:[7,11,2]},
    C:{frets:[-1,3,2,0,1,0],fingers:[0,3,2,0,1,0],pcs:[0,4,7]},
    F:{frets:[-1,-1,3,2,1,1],fingers:[0,0,3,2,1,1],pcs:[5,9,0]},
    Bm:{frets:[-1,2,4,4,3,2],fingers:[0,1,3,4,2,1],pcs:[11,2,6]},
    'F#m':{frets:[2,4,4,2,2,2],fingers:[1,3,4,1,1,1],pcs:[6,9,1]},
    A7:{frets:[-1,0,2,0,2,0],fingers:[0,0,2,0,3,0],pcs:[9,1,4,7]},
    D7:{frets:[-1,-1,0,2,1,2],fingers:[0,0,0,2,1,3],pcs:[2,6,9,0]},
    E7:{frets:[0,2,0,1,0,0],fingers:[0,2,0,1,0,0],pcs:[4,8,11,2]},
    E5:{frets:[0,2,2,-1,-1,-1],fingers:[0,1,3,0,0,0],pcs:[4,11]},
    A5:{frets:[-1,0,2,2,-1,-1],fingers:[0,0,1,3,0,0],pcs:[9,4]},
    D5:{frets:[-1,5,7,7,-1,-1],fingers:[0,1,3,3,0,0],pcs:[2,9]},
    D5:{frets:[-1,5,7,7,-1,-1],fingers:[0,1,3,4,0,0],pcs:[2,9]}
  };
  // Cinco formas CAGED del acorde A mayor, cuerdas 6ª→1ª (E-A-D-G-B-e).
  // Cada forma se valida con la afinación real; no son las cinco cajas pentatónicas.
  const CAGED_A = [
    {shape:'A',start:1,frets:[-1,0,2,2,2,0],fingers:[0,0,1,2,3,0],barre:null,position:'posición abierta',root:'A en 5ª cuerda al aire'},
    {shape:'G',start:2,frets:[5,4,2,2,2,5],fingers:[3,2,1,1,1,4],barre:{fret:2,top:1,bottom:3},position:'trastes 2–5',root:'A en 6ª cuerda, traste 5'},
    {shape:'E',start:5,frets:[5,7,7,6,5,5],fingers:[1,3,4,2,1,1],barre:{fret:5,top:0,bottom:5},position:'trastes 5–7',root:'A en 6ª cuerda, traste 5'},
    {shape:'D',start:7,frets:[-1,-1,7,9,10,9],fingers:[0,0,1,3,4,2],barre:null,position:'trastes 7–10',root:'A en 4ª cuerda, traste 7'},
    {shape:'C',start:9,frets:[-1,12,11,9,10,9],fingers:[0,4,3,1,2,1],barre:{fret:9,top:0,bottom:2},position:'trastes 9–12',root:'A en 5ª cuerda, traste 12'}
  ];
  // Cinco cajas de A menor pentatónica: [trastes por cuerda 6ª→1ª].
  const BOXES = [
    [[5,8],[5,7],[5,7],[5,7],[5,8],[5,8]],
    [[8,10],[7,10],[7,10],[7,9],[8,10],[8,10]],
    [[10,12],[10,12],[10,12],[9,12],[10,13],[10,12]],
    [[12,15],[12,15],[12,14],[12,14],[13,15],[12,15]],
    [[15,17],[15,17],[14,17],[14,17],[15,17],[15,17]]
  ];
  function marker(st,f,kind='scale',label=null,extra={}) {
    const n=note(st,f);
    return {row:5-st,string:st,f,label:label||n,kind,...extra};
  }
  function allScaleMarks(pcs,from,to,rootPcs=[],bluePcs=[]) {
    const out=[];
    for(let st=0;st<6;st++) for(let f=from;f<=to;f++) {
      const n=pc(OPEN[st]+f);
      if(pcs.includes(n)) out.push(marker(st,f,rootPcs.includes(n)?'root':bluePcs.includes(n)?'blue':'scale',bluePcs.includes(n)?'Eb':null));
    }
    return out;
  }
  function boxMarks(which) {
    return BOXES[which-1].flatMap((frets,st)=>frets.map(f=>marker(st,f,pc(OPEN[st]+f)===9?'root':'scale')));
  }
  function board(from,to,marks,title,caption,extra='') {
    const W=920,L=88,R=890,T=58,B=330,firstFret=from===0?1:from,cells=Math.max(1,to-firstFret+1),dx=(R-L)/cells,ys=Array.from({length:6},(_,r)=>T+r*(B-T)/5);
    // El cero es cuerda al aire y se coloca fuera de la cejuela.
    // El centro del espacio entre la cejuela y el primer traste corresponde al traste 1.
    const fretX=f=>f===0?L-25:L+(f-firstFret+.5)*dx;
    let s='<svg viewBox="0 0 920 420" role="img" aria-label="'+esc(title+'. '+caption)+'">';
    s+='<text x="88" y="24" fill="#e5a84b" font-size="16" font-weight="700">'+esc(title)+'</text>';
    s+='<text x="88" y="44" fill="#aeb6bf" font-size="12">'+esc(caption)+'</text>';
    s+='<rect x="'+L+'" y="'+T+'" width="'+(R-L)+'" height="'+(B-T)+'" rx="5" fill="#49382d" stroke="#a98a68"/>';
    for(let i=0;i<=cells;i++){const x=L+i*dx;s+='<line x1="'+x+'" y1="'+T+'" x2="'+x+'" y2="'+B+'" stroke="#c6b8a5" stroke-width="'+(i===0?4:1.4)+'"/>';}
    for(let f=firstFret;f<=to;f++){const x=fretX(f);s+='<text x="'+x+'" y="51" text-anchor="middle" fill="#aeb6bf" font-size="11">'+f+'</text>';}
    if(from===0)s+='<text x="'+(L-25)+'" y="51" text-anchor="middle" fill="#5cc7b1" font-size="11">0</text>';
    ys.forEach((y,r)=>{s+='<line x1="'+L+'" y1="'+y+'" x2="'+R+'" y2="'+y+'" stroke="#d7c8b3" stroke-width="'+(1.2+r*.2)+'"/><text x="22" y="'+(y+4)+'" fill="#f2f0e9" font-size="14">'+STRINGS_TOP[r]+'</text>';});
    const visible=marks.filter(m=>m.f>=from&&m.f<=to);
    const ordered=visible.filter(m=>Number.isFinite(m.seq)).sort((a,b)=>a.seq-b.seq);
    const paths=[];let activePath=[];
    ordered.forEach(m=>{if(m.breakBefore&&activePath.length>1){paths.push(activePath);activePath=[m];}else activePath.push(m);});
    if(activePath.length>1)paths.push(activePath);
    paths.forEach(path=>{const pts=path.map(m=>fretX(m.f)+','+ys[m.row]).join(' ');s+='<polyline points="'+pts+'" fill="none" stroke="#f4d8a2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 5" opacity=".8"/>';});
    visible.forEach(m=>{const x=fretX(m.f),y=ys[m.row],c=m.color||(m.kind==='root'?'#e5a84b':m.kind==='blue'?'#e46d58':m.kind==='chord'?'#83b5ee':'#5cc7b1'),midi=Number.isFinite(m.string)?OPEN[m.string]+m.f:null,stringLabel=Number.isFinite(m.string)?(6-m.string)+'ª cuerda':'';const aria=midi===null?m.label:('Escuchar '+m.label+' en '+stringLabel+' traste '+m.f);s+='<g class="diagram-note"'+(midi===null?'':' tabindex="0" role="button" data-midi="'+midi+'" data-note="'+esc(m.label)+'" aria-label="'+esc(aria)+'"')+'><title>'+esc(aria)+'</title><circle cx="'+x+'" cy="'+y+'" r="13" fill="'+c+'" stroke="#15191e" stroke-width="2"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="#15191e" font-size="10" font-weight="700">'+esc(m.label)+'</text>';if(Number.isFinite(m.seq))s+='<circle cx="'+(x+10)+'" cy="'+(y-10)+'" r="7" fill="#f3f0e9" stroke="#15191e" stroke-width="1"/><text x="'+(x+10)+'" y="'+(y-7)+'" text-anchor="middle" fill="#15191e" font-size="8" font-weight="700">'+m.seq+'</text>';s+='</g>';});
    s+='<text x="488" y="370" text-anchor="middle" fill="#aeb6bf" font-size="12">1ª e aguda arriba · 6ª E grave abajo · trastes '+from+'–'+to+'</text>';
    if(extra)s+='<text x="488" y="393" text-anchor="middle" fill="#aeb6bf" font-size="11">'+esc(extra)+'</text>';
    return s+'</svg>';
  }
  function flow(title,steps,caption) {
    let s='<svg viewBox="0 0 900 250" role="img" aria-label="'+esc(title+'. '+caption)+'"><text x="28" y="26" fill="#e5a84b" font-size="15" font-weight="700">'+esc(title)+'</text>';
    const gap=850/steps.length,w=Math.min(155,gap-18);
    steps.forEach((v,i)=>{const x=25+i*gap;s+='<rect x="'+x+'" y="62" width="'+w+'" height="105" rx="9" fill="#252c34" stroke="'+(i===0?'#e5a84b':'#5cc7b1')+'" stroke-width="2"/><text x="'+(x+w/2)+'" y="105" text-anchor="middle" fill="#e5a84b" font-size="20" font-weight="700">'+esc(v[0])+'</text><text x="'+(x+w/2)+'" y="132" text-anchor="middle" fill="#f2f0e9" font-size="12">'+esc(v[1]||'')+'</text>';});
    s+='<text x="450" y="215" text-anchor="middle" fill="#aeb6bf" font-size="12">'+esc(caption)+'</text></svg>';return s;
  }
  function rhythm(title,beats,caption) {
    let s='<svg viewBox="0 0 900 235" role="img" aria-label="'+esc(title+'. '+caption)+'"><text x="25" y="25" fill="#e5a84b" font-size="15" font-weight="700">'+esc(title)+'</text>';
    const labels=beats.length===4?['1','2','3','4']:['1','y','2','y','3','y','4','y'];
    beats.forEach((v,i)=>{const x=30+i*108,c=v==='D'?'#e5a84b':v==='U'?'#5cc7b1':'#9aa3ad',t=v==='D'?'↓':v==='U'?'↑':'—';s+='<rect x="'+x+'" y="55" width="78" height="74" rx="8" fill="#252c34" stroke="#46505b"/><text x="'+(x+39)+'" y="98" text-anchor="middle" fill="'+c+'" font-size="30">'+t+'</text><text x="'+(x+39)+'" y="153" text-anchor="middle" fill="#aeb6bf" font-size="11">'+labels[i]+'</text>';});
    s+='<text x="450" y="202" text-anchor="middle" fill="#aeb6bf" font-size="12">'+esc(caption)+'</text></svg>';return s;
  }
  function chordDiagram(name) {
    const ch=CHORDS[name]; if(!ch)return '';
    const fs=ch.frets.filter(x=>x>0),min=Math.min(...fs),max=Math.max(...fs),start=min>3?min:1,end=start+4;
    const W=390,L=100,R=340,T=72,B=312,dx=(R-L)/5,dy=(B-T)/5;
    let s='<svg viewBox="0 0 390 360" role="img" aria-label="'+esc('Acorde '+name+'. Primera cuerda arriba. Digitación indicada en los círculos.')+'"><text x="195" y="25" text-anchor="middle" fill="#e5a84b" font-size="18" font-weight="700">'+name+'</text>';
    s+='<text x="195" y="47" text-anchor="middle" fill="#aeb6bf" font-size="11">'+(start===1?'posición abierta':'trastes '+start+'–'+end)+'</text>';
    for(let r=0;r<6;r++){const y=T+r*dy;s+='<line x1="'+L+'" y1="'+y+'" x2="'+R+'" y2="'+y+'" stroke="#d7c8b3" stroke-width="2"/><text x="62" y="'+(y+4)+'" fill="#aeb6bf" font-size="12">'+STRINGS_TOP[r]+'</text>';const f=ch.frets[5-r];s+='<text x="25" y="'+(y+4)+'" fill="'+(f<0?'#e46d58':f===0?'#5cc7b1':'#aeb6bf')+'" font-size="13">'+(f<0?'×':f===0?'○':'')+'</text>';}
    for(let j=0;j<=5;j++){const x=L+j*dx;s+='<line x1="'+x+'" y1="'+T+'" x2="'+x+'" y2="'+B+'" stroke="#aeb6bf" stroke-width="'+(j===0&&start===1?4:1.5)+'"/>';}
    const barre={F:{fret:1,low:4,high:5},Bm:{fret:2,low:1,high:5},'F#m':{fret:2,low:0,high:5}}[name];
    if(barre){const x=L+(barre.fret-start+.5)*dx,y1=T+(5-barre.high)*dy,y2=T+(5-barre.low)*dy;s+='<line x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+y2+'" stroke="#e5a84b" stroke-width="13" stroke-linecap="round" opacity=".8"/><text x="'+(x+17)+'" y="'+((y1+y2)/2+4)+'" fill="#e5a84b" font-size="10">cejilla</text>';}
    for(let st=0;st<6;st++){const f=ch.frets[st],finger=ch.fingers[st],row=5-st;if(f>0){const x=L+(f-start+.5)*dx,y=T+row*dy;if(x>=L&&x<=R){s+='<circle cx="'+x+'" cy="'+y+'" r="12" fill="'+(pc(OPEN[st]+f)===ch.pcs[0]?'#e5a84b':'#5cc7b1')+'"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="#15191e" font-size="10" font-weight="700">'+(finger||'•')+'</text>';}}}
    s+='<text x="195" y="344" text-anchor="middle" fill="#aeb6bf" font-size="10">Números = dedos · O = al aire · X = no tocar</text></svg>';return s;
  }
  function handDiagram(mode,title,caption) {
    const palm=mode==='palm';
    let s='<svg viewBox="0 0 900 330" role="img" aria-label="'+esc(title+'. '+caption)+'"><text x="28" y="26" fill="#e5a84b" font-size="16" font-weight="700">'+esc(title)+'</text>';
    // Esquema original, no a escala: cuerpo, puente, mástil y manos.
    s+='<path d="M555 120 C585 68 690 65 744 111 C788 149 781 227 729 257 C674 288 592 257 564 209 C548 180 542 146 555 120Z" fill="#303944" stroke="#aeb6bf" stroke-width="3"/>';
    s+='<rect x="85" y="113" width="510" height="102" rx="8" fill="#49382d" stroke="#c6b8a5" stroke-width="3"/><path d="M85 113 L38 132 L38 197 L85 215Z" fill="#6a5542" stroke="#c6b8a5" stroke-width="2"/>';
    for(let i=0;i<6;i++){const y=124+i*16;s+='<line x1="38" y1="'+y+'" x2="744" y2="'+y+'" stroke="#e5d7c4" stroke-width="'+(i===0?1:1.4)+'"/>';}
    for(let f=0;f<=7;f++){const x=85+f*62;s+='<line x1="'+x+'" y1="113" x2="'+x+'" y2="215" stroke="#c6b8a5" stroke-width="'+(f===0?4:1.2)+'"/>';}
    s+='<rect x="588" y="147" width="45" height="34" rx="4" fill="#c6b8a5"/><rect x="628" y="145" width="15" height="38" rx="3" fill="#e5a84b"/>';
    // Left-hand fingers around the neck.
    s+='<path d="M300 70 C315 48 350 45 367 62 L390 90 C400 102 389 116 375 109 L356 91 L359 132 L382 150 C395 162 382 177 368 167 L339 146 L331 190 C328 207 308 207 306 189 L304 147 L278 173 C265 187 251 173 262 158 L292 121 L286 91Z" fill="#e6b28c" stroke="#8a614c" stroke-width="3"/>';
    s+='<text x="300" y="48" text-anchor="middle" fill="#e5a84b" font-size="15" font-weight="700">MANO IZQUIERDA</text><path d="M300 53 L320 69" stroke="#e5a84b" stroke-width="2"/>';
    // Picking hand, slightly behind the bridge.
    s+='<path d="M650 47 C669 32 694 40 698 60 L704 105 C706 119 694 128 683 118 L671 94 L664 131 C661 147 642 147 641 130 L641 94 L624 116 C614 129 598 117 606 103 L632 66Z" fill="#e6b28c" stroke="#8a614c" stroke-width="3"/>';
    s+='<text x="690" y="28" text-anchor="middle" fill="#5cc7b1" font-size="15" font-weight="700">MANO DERECHA</text><path d="M685 34 L674 53" stroke="#5cc7b1" stroke-width="2"/>';
    if(palm){
      s+='<rect x="625" y="141" width="67" height="20" rx="8" fill="#e5a84b" opacity=".9"/><path d="M696 150 L805 103" stroke="#e5a84b" stroke-width="3"/><text x="808" y="94" text-anchor="end" fill="#e5a84b" font-size="14" font-weight="700">PALMA junto al puente</text><text x="808" y="114" text-anchor="end" fill="#f2f0e9" font-size="12">contacto ligero, no presión excesiva</text>';
    } else {
      s+='<path d="M652 104 L612 132" stroke="#5cc7b1" stroke-width="3"/><path d="M605 129 l9 2 -3 9" fill="none" stroke="#5cc7b1" stroke-width="3"/><text x="812" y="93" text-anchor="end" fill="#5cc7b1" font-size="14" font-weight="700">PÚA</text><text x="812" y="113" text-anchor="end" fill="#f2f0e9" font-size="12">movimiento corto y alternado</text>';
      s+='<path d="M375 117 L420 80" stroke="#e5a84b" stroke-width="2"/><text x="430" y="76" fill="#e5a84b" font-size="13">Pulgar detrás del mástil</text><text x="430" y="94" fill="#f2f0e9" font-size="11">dedos curvos · pisar cerca del traste</text>';
    }
    s+='<text x="450" y="294" text-anchor="middle" fill="#aeb6bf" font-size="12">'+esc(caption)+'</text><text x="450" y="316" text-anchor="middle" fill="#aeb6bf" font-size="11">Esquema didáctico, no una postura anatómica a escala.</text></svg>';
    return s;
  }
  function cagedFormDiagram(form) {
    const rows=['e','B','G','D','A','E'],L=120,R=380,T=92,B=262,dx=(R-L)/5,dy=(B-T)/5,start=form.start;
    const pcColors={9:'#e5a84b',1:'#83b5ee',4:'#5cc7b1'};
    let s='<svg viewBox="0 0 450 345" role="img" aria-label="Forma '+form.shape+' del acorde A mayor, '+form.position+'. '+form.root+'">';
    s+='<text x="225" y="26" text-anchor="middle" fill="#e5a84b" font-size="17" font-weight="700">FORMA '+form.shape+' · A MAYOR</text>';
    s+='<text x="225" y="48" text-anchor="middle" fill="#aeb6bf" font-size="12">'+form.position+'</text>';
    s+='<rect x="'+L+'" y="'+(T-2)+'" width="'+(R-L)+'" height="'+(B-T+4)+'" rx="4" fill="#49382d" stroke="#a98a68"/>';
    for(let i=0;i<=5;i++){const x=L+i*dx;s+='<line x1="'+x+'" y1="'+T+'" x2="'+x+'" y2="'+B+'" stroke="#c6b8a5" stroke-width="'+(i===0?3:1.35)+'"/>';}
    rows.forEach((str,row)=>{const y=T+row*dy;s+='<line x1="'+L+'" y1="'+y+'" x2="'+R+'" y2="'+y+'" stroke="#e5d7c4" stroke-width="'+(1.35+row*.16)+'"/><text x="52" y="'+(y+4)+'" text-anchor="middle" fill="#f2eee7" font-size="13" font-weight="700">'+str+'</text>';});
    for(let fret=start;fret<start+5;fret++){const x=L+(fret-start+.5)*dx;s+='<text x="'+x+'" y="82" text-anchor="middle" fill="#aeb6bf" font-size="11">'+fret+'</text>';}
    s+='<text x="22" y="82" fill="#aeb6bf" font-size="10">TRASTE</text>';
    if(form.barre){const x=L+(form.barre.fret-start+.5)*dx,y1=T+form.barre.top*dy,y2=T+form.barre.bottom*dy,ym=(y1+y2)/2;s+='<line x1="'+x+'" y1="'+y1+'" x2="'+x+'" y2="'+y2+'" stroke="#e5a84b" stroke-width="11" stroke-linecap="round" opacity=".82"/><circle cx="'+(x+17)+'" cy="'+ym+'" r="9" fill="#f3f0e9" stroke="#15191e" stroke-width="1"/><text x="'+(x+17)+'" y="'+(ym+3)+'" text-anchor="middle" fill="#15191e" font-size="10" font-weight="700">1</text>';}
    for(let st=0;st<6;st++){
      const fret=form.frets[st],row=5-st,y=T+row*dy;
      if(fret<0){s+='<text x="92" y="'+(y+5)+'" text-anchor="middle" fill="#e46d58" font-size="17" font-weight="700">×</text>';continue;}
      const midi=OPEN[st]+fret,n=pc(midi),label=PC[n],color=pcColors[n]||'#5cc7b1';
      if(fret===0){
        s+='<g class="diagram-note" tabindex="0" role="button" data-midi="'+midi+'" data-note="'+label+'" aria-label="Escuchar '+label+' en '+(6-st)+'ª cuerda al aire"><title>'+label+' · '+(6-st)+'ª cuerda al aire</title><circle cx="92" cy="'+y+'" r="13" fill="none" stroke="'+color+'" stroke-width="2.5"/><text x="92" y="'+(y+4)+'" text-anchor="middle" fill="'+color+'" font-size="10" font-weight="700">0</text></g>';
      } else {
        const x=L+(fret-start+.5)*dx,barred=!!(form.barre&&form.barre.fret===fret&&row>=form.barre.top&&row<=form.barre.bottom);
        s+='<g class="diagram-note" tabindex="0" role="button" data-midi="'+midi+'" data-note="'+label+'" aria-label="Escuchar '+label+' en '+(6-st)+'ª cuerda, traste '+fret+'"><title>'+label+' · '+(6-st)+'ª cuerda · traste '+fret+'</title><circle cx="'+x+'" cy="'+y+'" r="14" fill="'+color+'" stroke="#111820" stroke-width="2"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="#15191e" font-size="10" font-weight="700">'+label+'</text>';
        const finger=form.fingers[st];
        if(finger&&!barred)s+='<circle cx="'+(x+12)+'" cy="'+(y-12)+'" r="7" fill="#f4f1e9" stroke="#15191e" stroke-width="1"/><text x="'+(x+12)+'" y="'+(y-9)+'" text-anchor="middle" fill="#15191e" font-size="8" font-weight="700">'+finger+'</text>';
        s+='</g>';
      }
    }
    s+='<text x="225" y="298" text-anchor="middle" fill="#e5a84b" font-size="11" font-weight="700">Raíz A · '+esc(form.root)+'</text>';
    s+='<text x="225" y="319" text-anchor="middle" fill="#aeb6bf" font-size="10">Ámbar = raíz A · Azul = tercera C# · Turquesa = quinta E</text></svg>';
    return s;
  }
  function cagedLessonVisual() {
    const cards=CAGED_A.map(form=>'<section class="caged-form-card"><h4>Forma '+form.shape+'</h4>'+cagedFormDiagram(form)+'</section>').join('');
    return '<div class="caged-lesson"><div class="caged-intro"><h4>CAGED · cinco formas del MISMO acorde: A mayor</h4><p>CAGED nombra las formas abiertas C–A–G–E–D. Al recorrer A mayor desde la forma abierta, el orden por el mástil es <b>A → G → E → D → C</b>. Todas suenan A mayor y contienen A, C# y E. No son cinco notas ni cinco cajas pentatónicas.</p><div class="caged-note-key"><span><i class="root"></i> A · raíz</span><span><i class="third"></i> C# · tercera mayor</span><span><i class="fifth"></i> E · quinta</span><span>1–4 = dedos · barra dorada = cejilla con dedo 1</span></div></div>'+flow('RECORRIDO DE A MAYOR POR EL MÁSTIL',[['A','abierta'],['G','2–5'],['E','5–7'],['D','7–10'],['C','9–12']],'Empieza en la forma A abierta; las posiciones vecinas comparten notas y se solapan.')+'<div class="caged-forms-grid">'+cards+'</div><div class="caged-practice"><b>Cómo estudiarlas</b><ol><li>Empieza por la forma A abierta y di las notas A–C#–E.</li><li>Sigue el orden de A mayor: A, G, E, D y C. Toca cada cuerda por separado para comprobar que suena.</li><li>En cada forma localiza las raíces A (puntos ámbar) antes de rasguear el acorde.</li><li>Conecta dos formas vecinas usando una nota común; no intentes aprenderlas todas a velocidad el primer día.</li></ol></div></div>';
  }
  function bendDiagram() {
    const L=120,R=830,T=62,dy=28,from=5,to=10,dx=(R-L)/(to-from+1),gY=T+2*dy;
    const xFor=f=>L+(f-from+.5)*dx,xD=xFor(7),xE=xFor(9);
    let s='<svg viewBox="0 0 900 300" role="img" aria-label="Bend de un tono en tercera cuerda: D4 en traste 7 sube hasta la altura E4, comparada con traste 9">';
    s+='<text x="26" y="25" fill="#e5a84b" font-size="16" font-weight="700">BEND DE UN TONO · 3.ª CUERDA G</text><text x="26" y="45" fill="#aeb6bf" font-size="12">La mano permanece en el traste 7; la cuerda sube de altura hasta igualar E4.</text>';
    s+='<rect x="'+L+'" y="'+(T-10)+'" width="'+(R-L)+'" height="'+(dy*5+20)+'" rx="6" fill="#49382d" stroke="#a98a68"/>';
    for(let f=from;f<=to+1;f++){const x=L+(f-from)*dx;s+='<line x1="'+x+'" y1="'+(T-10)+'" x2="'+x+'" y2="'+(T+dy*5+10)+'" stroke="#c6b8a5" stroke-width="'+(f===from?4:1.4)+'"/>';}
    for(let f=from;f<=to;f++){s+='<text x="'+xFor(f)+'" y="58" text-anchor="middle" fill="#aeb6bf" font-size="11">'+f+'</text>';}
    ['e','B','G','D','A','E'].forEach((str,i)=>{const y=T+i*dy;s+='<line x1="'+L+'" y1="'+y+'" x2="'+R+'" y2="'+y+'" stroke="'+(i===2?'#5cc7b1':'#e5d7c4')+'" stroke-width="'+(i===2?3:1.4)+'"/><text x="82" y="'+(y+4)+'" fill="'+(i===2?'#5cc7b1':'#f2eee7')+'" font-size="13">'+str+'</text>';});
    s+='<circle cx="'+xD+'" cy="'+gY+'" r="14" fill="#5cc7b1" stroke="#111820" stroke-width="2"/><text x="'+xD+'" y="'+(gY+4)+'" text-anchor="middle" fill="#111820" font-size="11" font-weight="700">D</text>';
    s+='<path d="M'+xD+' '+(gY-18)+' C'+(xD-8)+' '+(gY-58)+' '+(xD+32)+' '+(gY-70)+' '+(xD+62)+' '+(gY-70)+'" fill="none" stroke="#e5a84b" stroke-width="4" stroke-linecap="round"/><path d="M'+(xD+52)+' '+(gY-81)+' L'+(xD+66)+' '+(gY-70)+' L'+(xD+50)+' '+(gY-63)+'" fill="none" stroke="#e5a84b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    s+='<text x="'+(xD+82)+'" y="'+(gY-74)+'" fill="#e5a84b" font-size="15" font-weight="700">E4 · nota objetivo</text>';
    s+='<circle cx="'+xE+'" cy="'+gY+'" r="13" fill="#e5a84b" stroke="#111820" stroke-width="2" opacity=".8"/><text x="'+xE+'" y="'+(gY+4)+'" text-anchor="middle" fill="#111820" font-size="11" font-weight="700">E</text>';
    s+='<text x="'+xD+'" y="270" text-anchor="middle" fill="#5cc7b1" font-size="12" font-weight="700">Inicio: D4 · traste 7</text><text x="'+xE+'" y="270" text-anchor="middle" fill="#e5a84b" font-size="12" font-weight="700">Referencia: E4 · traste 9</text><text x="450" y="292" text-anchor="middle" fill="#aeb6bf" font-size="12">No deslices al traste 9: mantén el dedo en el 7 y empuja la cuerda hasta alcanzar E4.</text></svg>';
    return s;
  }
  function vibratoDiagram() {
    const L=115,R=820,T=66,dy=27,from=3,to=8,dx=(R-L)/(to-from+1),x=L+(5-from+.5)*dx,y=T;
    let s='<svg viewBox="0 0 900 280" role="img" aria-label="Vibrato controlado en primera cuerda, nota A4 en traste 5">';
    s+='<text x="26" y="25" fill="#e5a84b" font-size="16" font-weight="700">VIBRATO · MANTÉN EL CENTRO DE LA NOTA</text><text x="26" y="45" fill="#aeb6bf" font-size="12">Primera cuerda e · traste 5 = A4. La oscilación rodea la afinación central, no se aleja de ella.</text>';
    s+='<rect x="'+L+'" y="'+(T-10)+'" width="'+(R-L)+'" height="70" rx="6" fill="#49382d" stroke="#a98a68"/>';
    for(let f=from;f<=to+1;f++){const xx=L+(f-from)*dx;s+='<line x1="'+xx+'" y1="'+(T-10)+'" x2="'+xx+'" y2="'+(T+60)+'" stroke="#c6b8a5" stroke-width="'+(f===from?4:1.4)+'"/>';}
    for(let f=from;f<=to;f++)s+='<text x="'+(L+(f-from+.5)*dx)+'" y="58" text-anchor="middle" fill="#aeb6bf" font-size="11">'+f+'</text>';
    s+='<line x1="'+L+'" y1="'+y+'" x2="'+R+'" y2="'+y+'" stroke="#e5d7c4" stroke-width="2.4"/><text x="75" y="'+(y+4)+'" text-anchor="middle" fill="#5cc7b1" font-size="13">e</text>';
    s+='<circle cx="'+x+'" cy="'+y+'" r="14" fill="#e5a84b" stroke="#111820" stroke-width="2"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="#111820" font-size="11" font-weight="700">A</text>';
    s+='<text x="'+x+'" y="160" text-anchor="middle" fill="#e5a84b" font-size="13" font-weight="700">A4 · afinación central</text>';
    s+='<line x1="120" y1="198" x2="820" y2="198" stroke="#aeb6bf" stroke-width="1.5" stroke-dasharray="4 5"/><path d="M130 198 Q155 164 180 198 T230 198 T280 198 T330 198 T380 198 T430 198 T480 198 T530 198 T580 198 T630 198 T680 198 T730 198 T780 198" fill="none" stroke="#5cc7b1" stroke-width="3"/>';
    s+='<text x="120" y="230" fill="#aeb6bf" font-size="12">Un movimiento pequeño, regular y centrado.</text><text x="820" y="230" text-anchor="end" fill="#aeb6bf" font-size="12">No conviertas el vibrato en un bend permanente.</text></svg>';
    return s;
  }
  function slideDiagram() {
    const L=115,R=820,T=63,dy=27,from=4,to=10,dx=(R-L)/(to-from+1),gY=T+2*dy,xFor=f=>L+(f-from+.5)*dx;
    const pts=[{f:5,n:'C',seq:1,c:'#5cc7b1'},{f:7,n:'D',seq:2,c:'#83b5ee'},{f:9,n:'E',seq:3,c:'#e5a84b'}];
    let s='<svg viewBox="0 0 900 270" role="img" aria-label="Slide ascendente en tercera cuerda desde C4 traste 5, D4 traste 7 y E4 traste 9">';
    s+='<text x="26" y="25" fill="#e5a84b" font-size="16" font-weight="700">SLIDE Y LIGADOS · 3.ª CUERDA G</text><text x="26" y="45" fill="#aeb6bf" font-size="12">Mantén la presión mientras te desplazas de un traste al siguiente.</text>';
    s+='<rect x="'+L+'" y="'+(T-10)+'" width="'+(R-L)+'" height="'+(dy*5+20)+'" rx="6" fill="#49382d" stroke="#a98a68"/>';
    for(let f=from;f<=to+1;f++){const xx=L+(f-from)*dx;s+='<line x1="'+xx+'" y1="'+(T-10)+'" x2="'+xx+'" y2="'+(T+dy*5+10)+'" stroke="#c6b8a5" stroke-width="'+(f===from?4:1.4)+'"/>';}
    for(let f=from;f<=to;f++)s+='<text x="'+xFor(f)+'" y="58" text-anchor="middle" fill="#aeb6bf" font-size="11">'+f+'</text>';
    ['e','B','G','D','A','E'].forEach((str,i)=>{const yy=T+i*dy;s+='<line x1="'+L+'" y1="'+yy+'" x2="'+R+'" y2="'+yy+'" stroke="'+(i===2?'#5cc7b1':'#e5d7c4')+'" stroke-width="'+(i===2?3:1.4)+'"/><text x="75" y="'+(yy+4)+'" text-anchor="middle" fill="'+(i===2?'#5cc7b1':'#f2eee7')+'" font-size="13">'+str+'</text>';});
    s+='<path d="M'+xFor(5)+' '+(gY-19)+' L'+xFor(9)+' '+(gY-19)+'" stroke="#e5a84b" stroke-width="3" stroke-dasharray="6 5"/><path d="M'+(xFor(9)-10)+' '+(gY-26)+' L'+xFor(9)+' '+(gY-19)+' L'+(xFor(9)-10)+' '+(gY-12)+'" fill="none" stroke="#e5a84b" stroke-width="3"/>';
    pts.forEach(p=>{const xx=xFor(p.f);s+='<circle cx="'+xx+'" cy="'+gY+'" r="13" fill="'+p.c+'" stroke="#111820" stroke-width="2"/><text x="'+xx+'" y="'+(gY+4)+'" text-anchor="middle" fill="#111820" font-size="10" font-weight="700">'+p.n+'</text><text x="'+xx+'" y="'+(gY+40)+'" text-anchor="middle" fill="#f2f0e9" font-size="11">'+p.seq+' · '+p.n+'4</text>';});
    s+='<text x="450" y="245" text-anchor="middle" fill="#aeb6bf" font-size="12">Slide: C (traste 5) → D (traste 7) → E (traste 9) · ligados: hammer-on/pull-off 5↔7 sin volver a pulsar cada nota.</text></svg>';
    return s;
  }
  function shuffleDiagram() {
    let s='<svg viewBox="0 0 900 250" role="img" aria-label="Shuffle de blues: cada pulso se divide en tres partes y se atacan la primera y la tercera">';
    s+='<text x="25" y="25" fill="#e5a84b" font-size="16" font-weight="700">SHUFFLE · SUBDIVISIÓN TERNARIA</text>';
    const labels=['1','trip','let','2','trip','let','3','trip','let','4','trip','let'];
    for(let beat=0;beat<4;beat++){
      const groupX=25+beat*218;s+='<rect x="'+groupX+'" y="46" width="202" height="152" rx="8" fill="#202832" stroke="#46505b"/>';
      s+='<text x="'+(groupX+101)+'" y="68" text-anchor="middle" fill="#f2f0e9" font-size="13">PULSO '+(beat+1)+'</text>';
      for(let sub=0;sub<3;sub++){const x=groupX+12+sub*61,attack=sub!==1,color=attack?(sub===0?'#e5a84b':'#5cc7b1'):'#87919c';s+='<rect x="'+x+'" y="82" width="52" height="62" rx="6" fill="#2c3540" stroke="'+color+'" stroke-width="'+(attack?2:1)+'"/><text x="'+(x+26)+'" y="108" text-anchor="middle" fill="'+color+'" font-size="16" font-weight="700">'+labels[beat*3+sub]+'</text><text x="'+(x+26)+'" y="131" text-anchor="middle" fill="#f2f0e9" font-size="18">'+(sub===0?'↓':sub===1?'—':'↑')+'</text>';}
      s+='<text x="'+(groupX+101)+'" y="174" text-anchor="middle" fill="#aeb6bf" font-size="11">largo · pausa · corto</text>';
    }
    s+='<text x="450" y="226" text-anchor="middle" fill="#aeb6bf" font-size="12">Cuenta «1-trip-let, 2-trip-let…»; toca en el número y en «let», deja «trip» sin ataque.</text></svg>';
    return s;
  }
  function soloArc() {
    let s='<svg viewBox="0 0 900 270" role="img" aria-label="Arco de solo: presentación, desarrollo, clímax y resolución">';
    s+='<text x="26" y="25" fill="#e5a84b" font-size="16" font-weight="700">CONSTRUYE UN SOLO CON DIRECCIÓN</text>';
    s+='<path d="M70 205 C200 205 240 145 355 145 S515 70 620 55 S760 130 830 200" fill="none" stroke="#5cc7b1" stroke-width="5"/>';
    const pts=[{x:70,y:205,t:'INICIO',d:'motivo corto'},{x:355,y:145,t:'DESARROLLO',d:'variación'},{x:620,y:55,t:'CLÍMAX',d:'más intensidad'},{x:830,y:200,t:'CIERRE',d:'nota de reposo'}];
    pts.forEach((p,i)=>{s+='<circle cx="'+p.x+'" cy="'+p.y+'" r="9" fill="'+(i===2?'#e46d58':i===3?'#e5a84b':'#5cc7b1')+'" stroke="#15191e" stroke-width="2"/><text x="'+p.x+'" y="'+(p.y+(i===2?-20:24))+'" text-anchor="middle" fill="#f2f0e9" font-size="13" font-weight="700">'+p.t+'</text><text x="'+p.x+'" y="'+(p.y+(i===2?-4:42))+'" text-anchor="middle" fill="#aeb6bf" font-size="11">'+p.d+'</text>';});
    s+='<text x="450" y="254" text-anchor="middle" fill="#aeb6bf" font-size="12">Sube la densidad y el registro gradualmente; termina con una frase clara y espacio.</text></svg>';
    return s;
  }
  let audioContext=null;
  function playMidi(midi) {
    try {
      const AudioContext=window.AudioContext||window.webkitAudioContext;
      if(!AudioContext)return;
      audioContext=audioContext||new AudioContext();
      if(audioContext.state==='suspended')audioContext.resume();
      const now=audioContext.currentTime,osc=audioContext.createOscillator(),gain=audioContext.createGain();
      osc.type='triangle';osc.frequency.setValueAtTime(440*Math.pow(2,(midi-69)/12),now);
      gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.62);
      osc.connect(gain);gain.connect(audioContext.destination);osc.start(now);osc.stop(now+.64);
    } catch(error) { console.warn('No se pudo reproducir la nota de referencia',error); }
  }
  function bindDiagram(root) {
    if(!root||root.dataset.noteAudioBound==='true')return;
    root.dataset.noteAudioBound='true';
    root.addEventListener('click',event=>{const mark=event.target.closest('.diagram-note[data-midi]');if(mark)playMidi(Number(mark.dataset.midi));});
    root.addEventListener('keydown',event=>{const mark=event.target.closest('.diagram-note[data-midi]');if(mark&&(event.key==='Enter'||event.key===' ')){event.preventDefault();playMidi(Number(mark.dataset.midi));}});
  }
  function visualHint(m,u) {
    if(m===0&&u===0)return 'La clave de sol se enrolla alrededor de la segunda línea, Sol (G4). En guitarra se escribe una octava por encima del sonido real: compara E3–A3–D4–G4–B4–E5 con las seis cuerdas.';
    if(m===0&&u===1)return 'El símbolo ♯ sube un semitono, ♭ baja un semitono y ♮ cancela la alteración. En el diapasón un semitono equivale a un traste.';
    if(m===6&&u===5)return 'CAGED son las cinco formas abiertas C–A–G–E–D. Para A mayor, el recorrido desde la forma abierta es A–G–E–D–C. Arriba está la primera cuerda e (aguda); abajo, la sexta E (grave). Los números indican dedos; × significa no tocar y 0 cuerda al aire.';
    if(m===8&&u===1)return 'Empieza con D4 en la tercera cuerda, traste 7. Mantén el dedo en ese traste y sube la cuerda hasta igualar E4, que puedes comprobar en el traste 9.';
    if(m===8&&u===2)return 'Sostén A4 en la primera cuerda, traste 5. El vibrato oscila ligeramente alrededor de esa afinación central; no debe convertirse en un bend que se queda alto.';
    if(m===8&&u===3)return 'En el slide mantén la presión mientras te desplazas C5→D7→E9 en la tercera cuerda. En hammer-on y pull-off no vuelvas a atacar cada nota con la púa.';
    const hints=[
      'Lee la partitura de izquierda a derecha y compara cada nota con la cuerda o el traste señalado. En los mapas de guitarra, la primera cuerda e (aguda) está arriba y la sexta E (grave) abajo.',
      'En los diagramas de acordes, cada línea horizontal es una cuerda. O significa cuerda al aire, X significa que no se toca y los números indican dedos. En ritmo, sigue la cuadrícula de izquierda a derecha y cuenta en voz alta.',
      'Ámbar señala la tónica A; turquesa marca otras notas de la escala. No recorras la caja sin pensar: di el nombre de la nota y escucha cómo resuelve.',
      'Las cinco posiciones comparten las mismas notas. Observa los puntos que se repiten y localiza las raíces A para saber dónde estás.',
      'I=A, IV=D y V=E. En el blues, sigue el compás y cambia las notas objetivo cuando cambia el acorde.',
      'Una triada contiene raíz, tercera y quinta. Compara los dos mapas: en mayor y menor cambia la tercera, no la raíz ni la quinta.',
      'La nota más grave determina la inversión. Mira qué nota queda en la cuerda más grave del grupo y canta el orden de las tres voces.',
      'Combina las notas del acorde con la pentatónica. Los números pequeños, cuando aparecen, indican el orden de la frase.',
      'La blue note genera tensión; un bend debe llegar a una nota objetivo afinada. Toca primero el destino y luego el gesto.',
      'En power chords importa la raíz y la quinta. En palm muting observa dónde descansa la palma, cerca del puente, sin tapar la vibración por completo.',
      'El intervalo se mide desde la raíz. Cuenta semitonos, canta la distancia y después comprueba la misma relación en otra zona del mástil.',
      'Construye motivos cortos, deja espacio y cambia la nota de resolución cuando cambia el acorde. La frase debe tener dirección, no parecer una escala corrida.'
    ];
    return hints[m]||'Observa la relación entre el concepto musical y su posición en la guitarra. Practica lentamente y comprueba el sonido.';
  }
  function wrap(m,i,body,cap) {
    const audioTip=body.includes('diagram-note')?'<p class="diagram-audio-tip">♫ Pulsa cualquier punto del diapasón para escuchar una referencia de esa nota (sonido sintetizado).</p>':'';
    return '<div class="lesson-visual sublesson-visual"><div class="lesson-visual-head"><span class="eyebrow">MAPA VISUAL · MÓDULO '+String(m+1).padStart(2,'0')+' · UNIDAD '+String(i+1).padStart(2,'0')+'</span><span class="visual-caption">'+esc(cap)+'</span></div><div class="lesson-svg-wrap">'+body+'</div>'+audioTip+'<div class="visual-coach"><b>Cómo leer este esquema</b><p>'+esc(visualHint(m,i))+'</p></div></div>';
  }
  function visualFor(m,u) {
    const pent=SCALE.aMinorPent, major=SCALE.aMajor, minor=SCALE.aMinor;
    if(m===0) {
      const staffNeck=(heading,notes,frets,caption)=>{
        const yFor=step=>154-step*9;
        let s='<div class="notation-pair"><section class="notation-panel"><h4>PENTAGRAMA · CLAVE DE SOL · NOTACIÓN PARA GUITARRA</h4><p>La clave de sol rodea la segunda línea, que es SOL. En guitarra las notas se escriben una octava por encima de su sonido real.</p><svg viewBox="0 0 760 250" role="img" aria-label="Pentagrama en clave de sol con notas de guitarra">';
        s+='<rect x="4" y="4" width="752" height="242" rx="8" fill="#202832"/>';
        for(let i=0;i<5;i++){const y=82+i*18, isGline=i===3;s+='<line x1="100" y1="'+y+'" x2="730" y2="'+y+'" stroke="'+(isGline?'#5cc7b1':'#d8d1c7')+'" stroke-width="'+(isGline?2.4:1.6)+'"/>';}
        s+='<text x="746" y="140" text-anchor="end" fill="#5cc7b1" font-size="12" font-weight="700">Sol · G4</text>';
        // Silueta vectorial basada en Noto Music U+1D11E (SIL Open Font License 1.1).
        // Se incorpora como trazado SVG para que la clave sea idéntica en todos los navegadores.
        s+='<title>Clave de sol: la espiral rodea la segunda línea, que corresponde a Sol</title><g transform="matrix(0.105 0 0 -0.105 28 162.7)"><path d="M314 801Q300 854 291 906Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341 1252.5Q362 1288 385.5 1311Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524 1156Q534 1106 534 1049Q534 978 515 907.5Q496 837 459.5 775Q423 713 372 666L407 498Q422 500 432 501Q442 502 447 502Q508 502 556 467.5Q604 433 632.5 377Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541 -164.5Q544 -182 545 -195Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376Q414 -398 363 -398Q311 -398 271 -378.5Q231 -359 208 -324.5Q185 -290 185 -245Q185 -197 211.5 -165Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357 -299Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472 -320Q511 -275 511 -205Q511 -188 507 -159.5Q503 -131 493 -91Q483 -51 477.5 -25Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96 184Q50 266 50 361Q50 451 91 530Q132 609 192.5 675Q253 741 314 801ZM341 826Q364 838 390 870.5Q416 903 440 945Q464 987 479 1029.5Q494 1072 494 1106Q494 1142 483 1163Q472 1184 445 1184Q421 1184 398.5 1162Q376 1140 358.5 1103.5Q341 1067 331 1022Q321 977 321 930Q321 898 327.5 872Q334 846 341 826ZM398 379Q371 373 347 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370Q271 410 302.5 442Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154 156Q188 100 247 65.5Q306 31 380 31Q400 31 420.5 35Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571 305.5Q549 341 512 362Q475 383 429 383Z" fill="#e5a84b"/></g><text x="15" y="225" fill="#e5a84b" font-size="12">SOL = 2ª línea</text>';
        notes.forEach((n,i)=>{const x=150+i*(570/Math.max(1,notes.length-1)),y=yFor(n.step);
          if(y>=172){for(let ly=172;ly<=y;ly+=18)s+='<line x1="'+(x-15)+'" y1="'+ly+'" x2="'+(x+15)+'" y2="'+ly+'" stroke="#d8d1c7" stroke-width="1.5"/>';}
          if(y<=64){for(let ly=64;ly>=y;ly-=18)s+='<line x1="'+(x-15)+'" y1="'+ly+'" x2="'+(x+15)+'" y2="'+ly+'" stroke="#d8d1c7" stroke-width="1.5"/>';}
          if(n.acc)s+='<text x="'+(x-22)+'" y="'+(y+5)+'" text-anchor="middle" fill="#f3c66e" font-size="24" font-weight="700">'+n.acc+'</text>';s+='<ellipse cx="'+x+'" cy="'+y+'" rx="10" ry="7" transform="rotate(-18 '+x+' '+y+')" fill="'+n.color+'" stroke="#111820" stroke-width="1.5"/><text x="'+x+'" y="'+(y-14)+'" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">'+n.label+'</text>';
        });
        s+='</svg><p class="notation-key"><b>Líneas, de abajo arriba:</b> Mi₄ · Sol₄ · Si₄ · Re₅ · Fa₅.<br><b>Espacios, de abajo arriba:</b> Fa₄ · La₄ · Do₅ · Mi₅.</p><p class="notation-key">La altura escrita conserva el nombre; la guitarra suena una octava más grave.</p></section>';
        const left=104,right=720,top=38,bottom=210,rows=['e','B','G','D','A','E'],dy=(bottom-top)/5,maxF=frets.maxF,step=(right-left)/(maxF+1);
        s+='<section class="notation-panel"><h4>DIAPASÓN · VISTA DE FRENTE</h4><p>La primera cuerda (e aguda) está arriba y la sexta (E grave) abajo. Cada traste sube un semitono.</p><svg viewBox="0 0 760 250" role="img" aria-label="'+caption+'"><rect x="'+left+'" y="'+top+'" width="'+(right-left)+'" height="'+(bottom-top)+'" rx="4" fill="#49382d" stroke="#b99b78" stroke-width="2"/>';
        for(let n=0;n<=maxF+1;n++){const x=left+n*step;s+='<line x1="'+x+'" y1="'+top+'" x2="'+x+'" y2="'+bottom+'" stroke="#c6b8a5" stroke-width="'+(n===0?6:1.5)+'"/>';}
        rows.forEach((str,r)=>{const y=top+r*dy;s+='<line x1="'+left+'" y1="'+y+'" x2="'+right+'" y2="'+y+'" stroke="#e5d7c4" stroke-width="'+(1.2+r*.25)+'"/><text x="70" y="'+(y+5)+'" text-anchor="middle" fill="#f2eee7" font-size="15" font-weight="700">'+str+'</text>';});
        for(let n=1;n<=maxF;n++){const x=left+(n-.5)*step;s+='<text x="'+x+'" y="230" text-anchor="middle" fill="#c6cbd1" font-size="11">'+n+'</text>';}
        frets.marks.forEach(mk=>{const y=top+mk.row*dy,x=mk.fret===0?left-13:left+(mk.fret-.5)*step,st=5-mk.row,midi=OPEN[st]+mk.fret,aria='Escuchar '+mk.label+' en '+(6-st)+'ª cuerda traste '+mk.fret;s+='<g class="diagram-note" tabindex="0" role="button" data-midi="'+midi+'" data-note="'+esc(mk.label)+'" aria-label="'+esc(aria)+'"><title>'+esc(aria)+'</title><circle cx="'+x+'" cy="'+y+'" r="12" fill="'+mk.color+'" stroke="#111820" stroke-width="2"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" fill="#15191e" font-size="10" font-weight="700">'+mk.label+'</text></g>';});
        s+='</svg><p class="notation-key">Cejuela a la izquierda · trastes numerados debajo · puntos = notas que aparecen en el pentagrama.</p></section></div><p class="notation-caption">'+heading+'</p>';
        return s;
      };
      if(u===0){
        const ns=[{label:'E₃',step:-7,color:'#e5a84b'},{label:'A₃',step:-4,color:'#5cc7b1'},{label:'D₄',step:-1,color:'#83b5ee'},{label:'G₄',step:2,color:'#c49be8'},{label:'B₄',step:4,color:'#e6a16c'},{label:'E₅',step:7,color:'#e5a84b'}];
        const rows=[5,4,3,2,1,0],marks=ns.map((n,i)=>({row:rows[i],fret:0,label:n.label[0],color:n.color}));
        return staffNeck('Cuerda 6→1: E₃–A₃–D₄–G₄–B₄–E₅ escritos para guitarra. Compara cada nota del pentagrama con la cuerda al aire correspondiente.',ns,{maxF:5,marks},'Pentagrama y diapasón con las seis cuerdas al aire');
      }
      if(u===1){
        const ns=[{label:'E₃',step:-7,acc:'',color:'#e5a84b'},{label:'E₃',step:-7,acc:'#',color:'#5cc7b1'},{label:'E₃',step:-7,acc:'♭',color:'#e46d58'},{label:'E₃',step:-7,acc:'♮',color:'#83b5ee'}];
        const marks=[{row:5,fret:0,label:'E',color:'#e5a84b'},{row:5,fret:1,label:'F / E#',color:'#5cc7b1'},{row:5,fret:11,label:'D# / Eb',color:'#e46d58'},{row:5,fret:12,label:'E',color:'#83b5ee'}];
        return staffNeck('Una alteración modifica la altura, no la posición de la nota en el pentagrama: E♮, E♯ y E♭. En el mástil compara E (0), E♯/F (1), E♭/D♯ (11) y E (12).',ns,{maxF:12,marks},'Pentagrama con sostenido, bemol y becuadro, enlazado al diapasón de la sexta cuerda');
      }
      if(u===2)return board(0,4,[marker(0,0,'root','E'),marker(0,1,'chord','F'),marker(0,2,'scale','F#'),marker(0,3,'chord','G'),marker(0,4,'scale','G#')],'Un traste = semitono · dos trastes = tono','Sexta cuerda: E(0)→F(1) = semitono · E(0)→F#(2) = tono','Cada traste consecutivo avanza un semitono.');
      if(u===3)return board(0,5,[marker(0,0,'root','E'),marker(0,1,'chord','F'),marker(1,2,'root','B'),marker(1,3,'chord','C'),marker(1,4,'scale','C#')],'Semitonos diatónicos y cromáticos','Diatónicos: E–F (6ª, 0→1) y B–C (5ª, 2→3) · Cromático: C–C# (5ª, 3→4)','En la guitarra todos ocupan un traste; cambia la escritura y el nombre de las notas.');
      if(u===4)return board(0,12,Array.from({length:13},(_,f)=>marker(0,f,f===0?'root':'scale',PC[pc(OPEN[0]+f)])),'Cifrado americano y ciclo cromático','C=Do · D=Re · E=Mi · F=Fa · G=Sol · A=La · B=Si','La línea muestra los 12 sonidos; algunas notas admiten dos escrituras, como C# y Db.');
      if(u===5)return board(0,12,allScaleMarks([0,2,4,5,7,9,11],0,12,[4,9]),'Notas naturales en el diapasón','Sexta: E–F–G–A–B–C–D–E · Quinta: A–B–C–D–E–F–G–A','Ámbar destaca las notas E y A como referencias; verde muestra las demás notas naturales.');
      if(u===6)return board(0,12,[marker(0,5,'root','A'),marker(2,7,'root','A'),marker(1,7,'chord','E'),marker(3,9,'chord','E')],'Desarrollo por octavas','A: 6ª traste 5 → 4ª traste 7 · E: 5ª traste 7 → 3ª traste 9','La segunda posición contiene la misma nota una octava más aguda.');
      return '<div class="triad-pair"><h4>Escala de C mayor · una octava sobre la sexta cuerda</h4>'+board(8,20,[marker(0,8,'root','C',{seq:1}),marker(0,10,'scale','D',{seq:2}),marker(0,12,'scale','E',{seq:3}),marker(0,13,'scale','F',{seq:4}),marker(0,15,'scale','G',{seq:5}),marker(0,17,'scale','A',{seq:6}),marker(0,19,'scale','B',{seq:7}),marker(0,20,'root','C',{seq:8})],'C–D–E–F–G–A–B–C · 6ª cuerda','Trastes 8, 10, 12, 13, 15, 17, 19 y 20','Observa el único semitono entre E–F y el otro entre B–C.')+flow('PATRÓN DE LA ESCALA MAYOR',[['I–II','Tono'],['II–III','Tono'],['III–IV','Semitono'],['IV–V','Tono'],['V–VI','Tono'],['VI–VII','Tono'],['VII–VIII','Semitono']],'T–T–S–T–T–T–S. El mapa muestra dónde cae cada nota sobre una cuerda real.')+'</div>';
    }
    if(m===1) {
      if(u===0)return handDiagram('both','COLOCA LAS DOS MANOS SIN TENSIÓN','La izquierda pisa justo detrás del traste y mantiene el pulgar relajado detrás del mástil; la derecha ataca cerca de las pastillas con movimiento corto.');
      if(u===1)return '<div class="chord-lesson-grid"><h4>Acordes abiertos iniciales · diagramas con digitación</h4>'+['Em','Am','E','A'].map(n=>'<div><b>'+n+'</b>'+chordDiagram(n)+'</div>').join('')+'</div>';
      if(u===2)return '<div class="triad-pair"><h4>Em → Am → E → A · prepara el siguiente acorde antes del cambio</h4><div class="chord-lesson-grid">'+['Em','Am','E','A'].map(n=>'<div><b>'+n+'</b>'+chordDiagram(n)+'</div>').join('')+'</div>'+rhythm('MANTÉN EL PULSO DURANTE EL CAMBIO',['D','D','D','D'],'Un compás por acorde. Cambia en el primer pulso del compás siguiente sin detener el brazo.')+'</div>';
      if(u===3)return rhythm('NEGRAS · 4/4',['D','D','D','D'],'Un rasgueo abajo por pulso. Cuatro ataques forman un compás completo.');
      if(u===4)return rhythm('CORCHEAS · 4/4',['D','U','D','U','D','U','D','U'],'Cuenta 1 y 2 y 3 y 4 y. Un ataque por cada subdivisión.');
      if(u===5)return '<div class="chord-lesson-grid"><h4>Acordes abiertos · diagramas con digitación</h4>'+['D','G','C'].map(n=>'<div><b>'+n+'</b>'+chordDiagram(n)+'</div>').join('')+'</div>';
      if(u===6)return rhythm('ACENTOS Y SILENCIOS',['D','U','-','U','D','-','D','U'],'El brazo sigue el movimiento en el hueco; apaga las cuerdas para que el silencio sea real.');
      if(u===7)return '<div class="triad-pair"><h4>Progresión Em–C–G–D · un compás por acorde</h4><div class="chord-lesson-grid">'+['Em','C','G','D'].map(n=>'<div><b>'+n+'</b>'+chordDiagram(n)+'</div>').join('')+'</div>'+rhythm('RASGUEO BASE · 4/4',['D','D','D','D'],'Cuatro negras abajo por compás. Cuando salga limpio, prueba ocho corcheas alternadas.')+'</div>';
      if(u===8)return '<div class="chord-lesson-grid"><h4>Cejillas · posiciones reales y traste de inicio</h4>'+['F','Bm','F#m'].map(n=>'<div><b>'+n+'</b>'+chordDiagram(n)+'</div>').join('')+'</div>';
      return flow('APLICACIÓN A UNA CANCIÓN',[['Acordes','progresión'],['Ritmo','tempo lento'],['Fragmento','2–4 compases'],['Unir','sin parar']],'Elige Have You Ever Seen the Rain o Zombie; simplifica el patrón si hace falta.');
    }
    if(m===2) {
      if(u===0)return '<div class="triad-pair"><h4>Las cinco notas de A menor pentatónica</h4>'+board(5,8,allScaleMarks(pent,5,8,[9]),'Caja inicial · A–C–D–E–G','A es la raíz · C la tercera menor · D la cuarta · E la quinta · G la séptima menor')+flow('FÓRMULA DE LA ESCALA',[['A','1 · raíz'],['C','♭3'],['D','4'],['E','5'],['G','♭7']],'La fórmula explica el sonido; el diapasón muestra dónde tocar esas cinco notas.')+'</div>';
      if(u===1)return board(5,8,boxMarks(1),'Caja 1 · A menor pentatónica','Trastes 5–8 · seis cuerdas · notas calculadas por afinación','Ámbar = A; verde = resto de la escala.');
      if(u===2)return board(5,9,[marker(0,5,'root','A',{seq:1}),marker(0,8,'scale','C',{seq:2}),marker(1,5,'scale','D',{seq:3}),marker(1,7,'scale','E',{seq:4,breakBefore:true}),marker(2,5,'scale','G',{seq:5}),marker(3,9,'scale','E',{seq:6}),marker(3,5,'scale','C',{seq:7}),marker(2,7,'root','A',{seq:8})],'Frase corta con notas reales','A–C–D · pausa · E–G–E–C–A','Los números marcan el orden. La línea se interrumpe donde debes dejar el silencio.');
      if(u===3)return board(5,10,[marker(3,7,'scale','D'),marker(3,9,'root','E'),marker(3,5,'scale','C')],'Slide y ligados en la tercera cuerda','G: traste 5 C → 7 D → 9 E','Hammer-on y pull-off entre trastes 5 y 7; slide 7→9.');
      return board(5,8,allScaleMarks(pent,5,8,[9]),'A menor pentatónica sobre A7','Resuelve en A, C o E y escucha la tensión de C frente a C# del acorde.');
    }
    if(m===3) {
      if(u===0)return board(5,17,allScaleMarks(pent,5,17,[9]),'Cinco posiciones conectadas','A menor pentatónica a lo largo del mástil','Las cinco zonas contienen las mismas notas. A aparece en ámbar.');
      if(u===1){const merged=new Map();boxMarks(1).concat(boxMarks(2)).forEach(x=>{const k=x.string+':'+x.f;if(merged.has(k))merged.set(k,{...x,kind:x.kind==='root'?'root':'chord'});else merged.set(k,x);});return board(5,10,[...merged.values()],'Solapamiento entre cajas 1 y 2','Caja 1: trastes 5–8 · Caja 2: 7–10','Las notas comunes aparecen una sola vez; azul = zona compartida.');}
      if(u===2)return board(7,10,boxMarks(2),'Caja 2 · A menor pentatónica','Trastes 7–10 · A está en 4ª cuerda traste 7 y 2ª cuerda traste 10.');
      if(u===3)return board(5,10,boxMarks(1).concat(boxMarks(2).map(x=>({...x,kind:x.kind==='root'?'root':'chord'}))),'Ruta de conexión 1 → 2','Cruza la zona común de trastes 7–8 con un slide o una frase corta.');
      if(u===4){const marks=[];for(let st=0;st<6;st++)for(let fret=4;fret<=10;fret++){const n=pc(OPEN[st]+fret);if(SCALE.aMinorPent.includes(n)){const kind=n===9?'root':n===0?'chord':'scale';marks.push(marker(st,fret,kind,n===0?'C':PC[n]));}}return board(4,10,marks,'A menor y C mayor pentatónicas · mismas notas','A menor: A–C–D–E–G · C mayor: C–D–E–G–A','Ámbar = A (centro de La menor) · azul = C (centro de Do mayor) · turquesa = notas compartidas.');}
    }
    if(m===4) {
      if(u===0){const roots=[];for(let st=0;st<6;st++)for(let fret=0;fret<=12;fret++){const n=pc(OPEN[st]+fret);if(n===9)roots.push({...marker(st,fret,'root','A'),color:'#e5a84b'});if(n===2)roots.push({...marker(st,fret,'scale','D'),color:'#5cc7b1'});if(n===4)roots.push({...marker(st,fret,'chord','E'),color:'#e46d58'});}return board(0,12,roots,'Fundamentales del blues I–IV–V','A (I) · D (IV) · E (V)','Ámbar=A7 · turquesa=D7 · rojo=E7. Busca cada raíz en 6ª y 5ª cuerda.');}
      if(u===1){const bars=['A7','A7','A7','A7','D7','D7','A7','A7','E7','D7','A7','E7'];let s='<svg viewBox="0 0 900 250" role="img" aria-label="Blues de 12 compases en A"><text x="24" y="24" fill="#e5a84b" font-size="15" font-weight="700">BLUES EN A · 12 COMPASES · 4/4</text>';bars.forEach((v,i)=>{const x=24+(i%6)*145,y=42+Math.floor(i/6)*88,col=v==='A7'?'#e5a84b':v==='D7'?'#5cc7b1':'#e46d58';s+='<rect x="'+x+'" y="'+y+'" width="125" height="64" rx="7" fill="#252c34" stroke="'+col+'" stroke-width="2"/><text x="'+(x+62)+'" y="'+(y+28)+'" text-anchor="middle" fill="#f2f0e9" font-size="21">'+v+'</text><text x="'+(x+62)+'" y="'+(y+49)+'" text-anchor="middle" fill="#aeb6bf" font-size="11">Compás '+(i+1)+'</text>';});s+='</svg>';return s;}
      if(u===2)return '<div class="chord-lesson-grid"><h4>Formas abiertas de los tres dominantes</h4>'+['A7','D7','E7'].map(n=>'<div><b>'+n+' · '+CHORDS[n].pcs.map(x=>PC[x]).join('–')+'</b>'+chordDiagram(n)+'</div>').join('')+'</div>';
      if(u===3)return shuffleDiagram();
      const groups=[{pcs:[9,1,7],r:9,c:'#e5a84b'},{pcs:[2,6,0],r:2,c:'#5cc7b1'},{pcs:[4,8,2],r:4,c:'#e46d58'}];const targets=[];for(const g of groups)for(let st=0;st<6;st++)for(let fret=0;fret<=12;fret++){const n=pc(OPEN[st]+fret);if(g.pcs.includes(n))targets.push({...marker(st,fret,n===g.r?'root':'chord',PC[n]),color:g.c});}return board(0,12,targets,'Notas objetivo A7–D7–E7','A7: A/C#/G · D7: D/F#/C · E7: E/G#/D','Canta una nota del acorde y cámbiala cuando cambie la armonía.');
    }
    if(m===5) {
      const groups=[
        {from:0,to:7,name:'E–A–D · cuerdas 6–5–4',maj:[[0,5,'A','root'],[1,4,'C#','chord'],[2,2,'E','chord']],min:[[0,5,'A','root'],[1,3,'C','chord'],[2,2,'E','chord']]},
        {from:8,to:14,name:'A–D–G · cuerdas 5–4–3',maj:[[1,12,'A','root'],[2,11,'C#','chord'],[3,9,'E','chord']],min:[[1,12,'A','root'],[2,10,'C','chord'],[3,9,'E','chord']]},
        {from:4,to:9,name:'D–G–B · cuerdas 4–3–2',maj:[[2,7,'A','root'],[3,6,'C#','chord'],[4,5,'E','chord']],min:[[2,7,'A','root'],[3,5,'C','chord'],[4,5,'E','chord']]},
        {from:0,to:7,name:'G–B–e · cuerdas 3–2–1',maj:[[3,2,'A','root'],[4,2,'C#','chord'],[5,0,'E','chord']],min:[[3,2,'A','root'],[4,1,'C','chord'],[5,0,'E','chord']]}
      ];
      const pair=g=>'<div class="triad-pair"><h4>'+g.name+'</h4>'+board(g.from,g.to,g.maj.map(x=>marker(x[0],x[1],x[3],x[2])),'A mayor · A–C#–E','Fundamental, tercera mayor y quinta')+board(g.from,g.to,g.min.map(x=>marker(x[0],x[1],x[3],x[2])),'A menor · A–C–E','Solo cambia la tercera: C# baja a C.')+'</div>';
      if(u===0)return '<div class="triad-pair"><h4>Una triada nace de tres grados de la escala</h4>'+flow('FÓRMULA',[['1','raíz'],['3','tercera'],['5','quinta']],'A mayor = A–C#–E; A menor = A–C–E.')+board(4,8,[marker(0,5,'root','A'),marker(1,4,'chord','C#'),marker(2,2,'chord','E')],'A mayor · posición en cuerdas 6–5–4','A–C#–E · raíz, tercera mayor y quinta')+'</div>';
      if(u>=1&&u<=4)return pair(groups[u-1]);
    }
    if(m===6) {
      const inversions=[
        {from:4,to:9,marks:[[2,7,'A','root'],[3,6,'C#','chord'],[4,5,'E','chord']],name:'Estado fundamental · A–C#–E',low:'A'},
        {from:8,to:14,marks:[[2,11,'C#','chord'],[3,9,'E','chord'],[4,10,'A','root']],name:'Primera inversión · C#–E–A',low:'C#'},
        {from:12,to:16,marks:[[2,14,'E','chord'],[3,14,'A','root'],[4,14,'C#','chord']],name:'Segunda inversión · E–A–C#',low:'E'}
      ];
      if(u<3){const v=inversions[u];return board(v.from,v.to,v.marks.map(x=>marker(x[0],x[1],x[3],x[2])),v.name,'Grupo de cuerdas D–G–B','La nota más grave de la triada es '+v.low+'.');}
      if(u===3)return '<div class="triad-pair"><h4>La misma triada, tres bajos diferentes</h4>'+inversions.map(v=>board(v.from,v.to,v.marks.map(x=>marker(x[0],x[1],x[3],x[2])),v.name,'Grupo D–G–B','La voz grave es '+v.low+'. Compara qué distancia se mueve cada nota.') ).join('')+'</div>';
      if(u===4)return board(0,15,allScaleMarks([9,1,4],0,15,[9]),'Voces de A mayor por el mástil','Localiza A, C# y E en zonas cercanas y elige la inversión que requiera menos movimiento.');
      return cagedLessonVisual();
    }
    if(m===7) {
      if(u===0)return board(4,10,[marker(2,7,'root','A'),marker(3,6,'chord','C#'),marker(4,5,'chord','E'),marker(5,3,'chord','G')],'Arpegio A7 · notas del acorde','A–C#–E–G en cuerdas 4ª, 3ª, 2ª y 1ª','Objetivos: raíz, tercera mayor, quinta y séptima menor.');
      if(u===1)return board(5,9,[marker(0,5,'root','A',{seq:1}),marker(0,8,'scale','C',{seq:2}),marker(1,5,'scale','D',{seq:3}),marker(1,7,'scale','E',{seq:4,breakBefore:true}),marker(2,5,'scale','G',{seq:5}),marker(3,9,'scale','E',{seq:6}),marker(3,5,'scale','C',{seq:7}),marker(2,7,'root','A',{seq:8})],'Lick corto de A menor','A–C–D · pausa · E–G–E–C · resuelve en A','Toca los números en orden; la línea discontinua se interrumpe en la pausa.');
      if(u===2)return '<div class="triad-pair"><h4>Del acorde a la frase y de vuelta al acorde</h4>'+board(5,9,[marker(0,5,'root','A',{seq:1}),marker(0,9,'chord','C#',{seq:2}),marker(1,7,'chord','E',{seq:3})],'1 · Arpegio A mayor','A–C#–E · escucha la estabilidad del acorde')+board(5,9,[marker(0,8,'scale','C',{seq:1}),marker(1,5,'scale','D',{seq:2}),marker(1,7,'scale','E',{seq:3}),marker(2,5,'scale','G',{seq:4})],'2 · Respuesta pentatónica','C–D–E–G · crea una frase corta y deja aire')+board(5,9,[marker(0,5,'root','A',{seq:1}),marker(0,9,'chord','C#',{seq:2}),marker(1,7,'chord','E',{seq:3}),marker(2,5,'chord','G',{seq:4})],'3 · Resolución en A7','Vuelve a A, C# o G para que el oyente reconozca el acorde')+'</div>';
      if(u===3)return '<div class="triad-pair"><h4>Dos frases: una pregunta y una respuesta</h4>'+board(5,8,[marker(0,5,'root','A',{seq:1}),marker(0,8,'scale','C',{seq:2}),marker(1,5,'scale','D',{seq:3}),marker(1,7,'scale','E',{seq:4})],'Pregunta · A–C–D–E','Repite el motivo sin cambiar su ritmo.')+board(5,8,[marker(0,5,'root','A',{seq:1}),marker(0,8,'scale','C',{seq:2}),marker(1,5,'scale','D',{seq:3}),marker(2,7,'root','A',{seq:4})],'Respuesta · A–C–D–A','Conserva el ritmo y modifica la nota final.')+'</div>';
      const targets=[{pcs:[9,1,7],r:9,c:'#e5a84b'},{pcs:[2,6,0],r:2,c:'#5cc7b1'},{pcs:[4,8,2],r:4,c:'#e46d58'}];const targetMarks=[];for(const g of targets)for(let st=0;st<6;st++)for(let fret=0;fret<=17;fret++){const n=pc(OPEN[st]+fret);if(g.pcs.includes(n))targetMarks.push({...marker(st,fret,n===g.r?'root':'chord',PC[n]),color:g.c});}return board(0,17,targetMarks,'Notas objetivo sobre A7, D7 y E7','A7: A/C#/G · D7: D/F#/C · E7: E/G#/D','No mantengas la misma nota de reposo en todos los compases.');
    }
    if(m===8) {
      if(u===0)return board(5,10,allScaleMarks(SCALE.aBlues,5,10,[9],[3]),'A blues · pentatónica más blue note','A–C–D–Eb–E–G','Eb (D#) es la blue note; úsala como tensión entre D y E.');
      if(u===1)return bendDiagram();
      if(u===2)return vibratoDiagram();
      if(u===3)return slideDiagram();
      return '<div class="triad-pair">'+soloArc()+board(5,10,allScaleMarks(pent,5,10,[9]),'Notas para repetir la misma frase con distinta dinámica','Mantén las notas y cambia ataque, volumen y duración','Primero toca suave; repite creciendo; deja una nota larga y termina con silencio.')+'</div>';
    }
    if(m===9) {
      if(u===0)return '<div class="chord-lesson-grid"><h4>Power chords · raíz y quinta</h4>'+['E5','A5','D5'].map(n=>'<div><b>'+n+' · '+CHORDS[n].pcs.map(x=>PC[x]).join('–')+'</b>'+chordDiagram(n)+'</div>').join('')+'</div>';
      if(u===1)return handDiagram('palm','PALM MUTING · DÓNDE APOYAR LA MANO','Apoya el canto de la palma sobre las cuerdas inmediatamente delante del puente. Ajusta la presión: el sonido debe quedar corto, no desaparecer.');
      if(u===2)return rhythm('PÚA ALTERNADA',['D','U','D','U','D','U','D','U'],'Empieza en una cuerda; cruza a otra sin alterar el pulso.');
      if(u===3)return board(0,7,[marker(0,0,'root','E'),marker(0,3,'scale','G'),marker(0,5,'root','A'),marker(1,2,'chord','B'),marker(1,5,'scale','D')],'Raíces y quintas para riffs','E–G–A en 6ª; B y D en 5ª','Identifica raíz, quinta y notas de paso antes de acelerar.');
      return '<div class="triad-pair">'+board(0,7,[marker(0,0,'root','E',{seq:1}),marker(0,3,'scale','G',{seq:2}),marker(0,5,'root','A',{seq:3}),marker(1,2,'chord','B',{seq:4}),marker(1,5,'scale','D',{seq:5})],'Mapa de un riff: raíces, quintas y notas de paso','Identifica las posiciones antes de memorizar el movimiento.')+flow('CÓMO MONTAR EL RIFF',[['Aislar','1 compás'],['Lento','sin errores'],['Unir','2 compases'],['Tocar','con batería']],'Repite el fragmento al tempo en que puedas controlar el ruido entre cuerdas.')+'</div>';
    }
    if(m===10) {
      if(u===0)return board(5,17,[['1',5],['♭2',6],['2',7],['♭3',8],['3',9],['4',10],['♭5',11],['5',12],['♭6',13],['6',14],['♭7',15],['7',16],['8',17]].map(([label,f],i)=>marker(0,f,i===0||i===12?'root':'scale',label)),'Intervalos desde A en sexta cuerda','Cada traste suma un semitono: 1–♭2–2–♭3–3–4–♭5–5–♭6–6–♭7–7–8','Canta cada intervalo, toca y compara su color. La octava está en el traste 17.');
      if(u===1)return '<div class="triad-pair"><h4>A mayor y A menor natural · compara las notas que cambian</h4>'+board(0,12,allScaleMarks(major,0,12,[9]),'A mayor · A–B–C#–D–E–F#–G#','Fórmula 1–2–3–4–5–6–7','Ámbar = tónica A; turquesa = demás grados.')+'<h4>A menor natural · A–B–C–D–E–F–G</h4>'+board(0,12,allScaleMarks(minor,0,12,[9]),'A menor natural','Fórmula 1–2–♭3–4–5–♭6–♭7','Ámbar = tónica A; turquesa = demás grados.')+'<p class="notation-caption">Comparación desde A: C# frente a C (tercera mayor/menor), F# frente a F (sexta mayor/menor) y G# frente a G (séptima mayor/menor). D y E se mantienen.</p></div>';
      if(u===2){const mk=(pcs,root,third,fifth)=>{const out=[];for(let st=0;st<6;st++)for(let f=0;f<=12;f++){const n=pc(OPEN[st]+f);if(pcs.includes(n))out.push(marker(st,f,n===root?'root':n===third?'chord':'scale'));}return out;};return '<div class="triad-pair"><h4>A, Am, D y E · arpegios en el diapasón</h4>'+board(0,12,mk([9,1,4],9,1,4),'A mayor · A–C#–E','Raíz A · tercera C# · quinta E')+board(0,12,mk([9,0,4],9,0,4),'A menor · A–C–E','Raíz A · tercera menor C · quinta E')+board(0,12,mk([2,6,9],2,6,9),'D mayor · D–F#–A','Raíz D · tercera F# · quinta A')+board(0,12,mk([4,8,11],4,8,11),'E mayor · E–G#–B','Raíz E · tercera G# · quinta B')+'</div>';}
      if(u===3)return '<div class="triad-pair"><h4>La calidad cambia por la tercera y la séptima</h4>'+board(4,9,allScaleMarks([9,1,4,7],4,9,[9]),'A7 · dominante','A–C#–E–G · tercera mayor y séptima menor')+board(4,9,allScaleMarks([9,0,4,7],4,9,[9]),'Am7 · menor séptima','A–C–E–G · tercera menor y séptima menor')+board(4,9,allScaleMarks([9,1,4,8],4,9,[9]),'Amaj7 · mayor séptima','A–C#–E–G# · tercera mayor y séptima mayor')+'</div>';
      return '<div class="triad-pair"><h4>Mayores y menores: qué cambia en el mástil</h4>'+board(0,12,allScaleMarks(SCALE.aMajor,0,12,[9]),'A mayor','A–B–C#–D–E–F#–G#','C# es la tercera mayor; F# y G# son sexta y séptima mayores.')+board(0,12,allScaleMarks(SCALE.aMinor,0,12,[9]),'A menor natural','A–B–C–D–E–F–G','C, F y G son tercera, sexta y séptima menores.')+'</div>';
    }
    if(m===11) {
      if(u===0)return board(5,10,[marker(0,5,'root','A',{seq:1}),marker(0,8,'scale','C',{seq:2}),marker(1,5,'scale','D',{seq:3})],'Motivo de tres notas','A–C–D · repite el ritmo y modifica la última nota.','1→2→3 indica el orden. Repite el mismo ritmo antes de variar el final.');
      if(u===1)return rhythm('RITMO Y ESPACIO',['D','-','-','U','D','-','-','U'],'Deja espacio entre frases; no rellenes todos los pulsos.');
      if(u===2){const groups=[{pcs:[9,1,7],r:9,c:'#e5a84b'},{pcs:[2,6,0],r:2,c:'#5cc7b1'},{pcs:[4,8,2],r:4,c:'#e46d58'}];const marks=[];for(const g of groups)for(let st=0;st<6;st++)for(let fret=0;fret<=17;fret++){const n=pc(OPEN[st]+fret);if(g.pcs.includes(n))marks.push({...marker(st,fret,n===g.r?'root':'chord',PC[n]),color:g.c});}return board(0,17,marks,'Notas de acorde para improvisar sobre I–IV–V','A7: A/C#/G · D7: D/F#/C · E7: E/G#/D','Cambia el color de referencia cada vez que cambia la armonía.');}
      if(u===3)return soloArc();
      if(u===4)return board(0,17,allScaleMarks(pent,0,17,[9]),'Mapa de repaso · A menor pentatónica','Integra caja, notas objetivo, ritmo, articulación y resolución.');
      const modes=[{n:0,label:'C jónico',chord:'Cmaj7',color:'#e5a84b'},{n:2,label:'D dórico',chord:'Dm7',color:'#5cc7b1'},{n:4,label:'E frigio',chord:'Em7',color:'#83b5ee'},{n:5,label:'F lidio',chord:'Fmaj7',color:'#c49be8'},{n:7,label:'G mixolidio',chord:'G7',color:'#e46d58'},{n:9,label:'A eólico',chord:'Am7',color:'#e6a16c'},{n:11,label:'B locrio',chord:'Bm7♭5',color:'#9cc66e'}];const modeMarks=[];for(let st=0;st<6;st++)for(let fret=0;fret<=12;fret++){const n=pc(OPEN[st]+fret);if(SCALE.cMajor.includes(n)){const mode=modes.find(x=>x.n===n);modeMarks.push(marker(st,fret,'scale',PC[n],{color:mode?mode.color:'#5cc7b1'}));}}const legend=modes.map(x=>x.label+' ('+x.chord+')').join(' · ');return '<div class="triad-pair"><h4>Los siete modos de C mayor · mismos sonidos, distinto centro</h4>'+board(0,12,modeMarks,'Mapa de las notas naturales y sus siete tónicas','C–D–E–F–G–A–B','Colores de tónica por modo; utiliza el acorde indicado y resuelve en la nota de ese color.')+'<p class="notation-caption">'+legend+'</p><p class="notation-caption">Practica tres ejemplos: C jónico sobre Cmaj7, D dórico sobre Dm7 y G mixolidio sobre G7. Después repite con los otros cuatro acordes diatónicos. El centro se oye por el acorde y la resolución, no por empezar la escala en otra nota.</p></div>';
    }
    return flow('APLICACIÓN MUSICAL',[['Escuchar','identifica'],['Localizar','diapasón'],['Practicar','lento'],['Aplicar','música']],'Comprueba que el diagrama coincide con el objetivo de la unidad.');
  }
  function runTests() {
    const chordShapesMatch=Object.values(CHORDS).every(ch=>{
      const actual=[...new Set(ch.frets.map((f,st)=>f>=0?pc(OPEN[st]+f):null).filter(n=>n!==null))].sort((a,b)=>a-b);
      const declared=[...new Set(ch.pcs)].sort((a,b)=>a-b);
      return actual.join(',')===declared.join(',');
    });
    const pentatonicBoxesValid=BOXES.every(box=>box.length===6&&box.every(pair=>pair.length===2)&&box.every((pair,st)=>pair.every(f=>SCALE.aMinorPent.includes(pc(OPEN[st]+f)))));
    const checks=[
      note(0,5)==='A' && note(2,7)==='A',
      note(1,7)==='E' && note(3,9)==='E',
      note(0,8)==='C' && note(1,3)==='C',
      note(0,0)==='E' && note(5,0)==='E' && STRINGS_TOP[0]==='e' && STRINGS_TOP[5]==='E',
      note(0,0)===note(0,12),
      pc(OPEN[0]+1)===pc(OPEN[0]+13),
      SCALE.aMajor.join(',')==='9,11,1,2,4,6,8',
      SCALE.aMinor.join(',')==='9,11,0,2,4,5,7',
      CHORDS.A7.pcs.join(',')==='9,1,4,7',
      CHORDS.D7.pcs.join(',')==='2,6,9,0',
      CHORDS.E7.pcs.join(',')==='4,8,11,2',
      chordShapesMatch,
      pentatonicBoxesValid,
      CAGED_A.length===5 && CAGED_A.map(x=>x.shape).join(',')==='A,G,E,D,C',
      CAGED_A.every(form=>[...new Set(form.frets.map((f,st)=>f>=0?pc(OPEN[st]+f):null).filter(n=>n!==null))].sort((a,b)=>a-b).join(',')==='1,4,9')
    ];
    console.assert(checks.every(Boolean),'Guitar Lab diagram engine validation failed',checks);
    return checks.every(Boolean);
  }
  window.GuitarLabMusic = Object.freeze({note,pc,PC,OPEN,SCALE,CHORDS,BOXES,CAGED_A,runTests,bindDiagram});
  window.sublessonDiagram = function(moduleIndex,unitIndex,unit) {
    const body=visualFor(moduleIndex,unitIndex);
    return wrap(moduleIndex,unitIndex,body,unit?.[0]||'Lección');
  };
  runTests();
  // El app original hace un primer render antes de cargar este módulo; refrescamos
  // la lección seleccionada para sustituir los diagramas antiguos por los calculados.
  if(typeof window.renderLesson==='function') window.renderLesson();
  bindDiagram(document.getElementById('lessonDetail'));
})();
