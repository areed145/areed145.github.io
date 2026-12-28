// The architecture diagrams, each drawn twice: wide for a desk, tall for a phone.
// box: [x, y, w, h, title, lines, kind]. kind: '' a piece, 'out' yours and not ours, 'plan' not built yet, 'zone' a frame around others.
// line: [points, label, label x, label y, kind]. kind: '' one way, 'two' both ways, 'plan' not built yet.
const DIAGRAMS = {
whole: {
  alt: 'People use Conn. Conn asks Seer and the rest. Sigint sends alerts to Dispatch, and Dispatch asks Helm for commands. Relay carries messages between the pieces. Lattice says which thing is which, and Dossier holds what documents say. Only Helm changes equipment.',
  wide: {w: 1180, h: 668, box: [
    [390,1,400,46,'People','','out'],
    [50,88,1080,60,'Conn','one screen over all of it, on a phone or in a terminal'],
    [50,190,1080,60,'Seer','reads the others, answers questions, suggests causes, keeps lessons'],
    [50,296,300,76,'Sigint','what changes by the minute'],[440,296,300,76,'Dispatch','who does what, by when'],[830,296,300,76,'Helm','changes equipment safely'],
    [50,414,1080,56,'Relay','carries every message, and keeps it when a link drops'],
    [50,512,300,76,'Lattice','which thing is which'],[440,512,300,76,'Dossier','what documents say'],
    [50,622,300,45,'Your historian','','out'],[440,622,300,45,'Your documents and tables','','out'],[830,622,300,45,'Your control systems','','out']],
  line: [
    [[590,47,590,88],'asks and decides',604,73,'two'],[[590,148,590,190],'questions, answers',604,174,'two'],[[590,250,590,296],'reads',604,278],
    [[350,334,440,334],'alerts',395,325],[[740,334,830,334],'asks',785,325],
    [[200,372,200,414],'',0,0,'two'],[[590,372,590,414],'',0,0,'two'],[[980,372,980,414],'',0,0,'two'],
    [[200,512,200,470],'merges',214,496],[[590,512,590,470],'what it read',604,496],[[440,550,350,550],'names',395,541],
    [[590,622,590,588],'',0,0],[[980,622,980,470],'states and alarms',994,550],
    [[50,645,20,645,20,334,50,334],'readings',14,500,'up'],[[1130,334,1160,334,1160,645,1130,645],'approved commands',1174,490,'up']]},
  tall: {w: 340, h: 772, box: [
    [30,1,274,38,'People','','out'],[30,72,274,52,'Conn','one screen over all of it'],[30,158,274,52,'Seer','answers, causes, lessons'],
    [30,244,274,52,'Sigint','what changes by the minute'],[30,330,274,52,'Dispatch','who does what, by when'],[30,416,274,52,'Helm','changes equipment safely'],
    [30,502,274,52,'Relay','carries every message'],
    [30,588,130,68,'Lattice','identity'],[174,588,130,68,'Dossier','documents'],
    [30,690,86,81,'Your',['historian'],'out'],[124,690,86,81,'Your',['documents','+ tables'],'out'],[218,690,86,81,'Your',['control','systems'],'out']],
  line: [
    [[167,39,167,72],'asks and decides',177,60,'two'],[[167,124,167,158],'questions, answers',177,146,'two'],[[167,210,167,244],'reads',177,232],
    [[167,296,167,330],'alerts',177,318],[[167,382,167,416],'asks for a command',177,404],[[167,468,167,502],'',0,0,'two'],
    [[95,588,95,554],'merges',105,576],[[239,588,239,554],'facts',249,576],[[190,690,190,656],'',0,0],
    [[30,730,10,730,10,270,30,270],'',0,0],[[304,442,330,442,330,745,304,745],'',0,0],[[304,715,317,715,317,528,304,528],'',0,0]]}},
tank: {
  alt: 'One water tank, SWD. Sigint watches its level and alarms at 75 percent. Dossier has the drawing, which says alarm at 85 and trip at 95, the procedure, which says to shut in wells above 85, and a work order about its pump. Lattice knows they all mean the same tank.',
  wide: {w: 1180, h: 478, box: [
    [0,1,290,74,'Level of the tank','a reading, all day long','out'],[0,104,290,74,'Drawing NF-PID-003','page 1','out'],[0,200,290,74,'Procedure NF-OP-012','page 1, “If it will not run”','out'],[0,296,290,74,'Work orders','row 40112','out'],
    [386,1,340,74,'Sigint','rings at 75%'],
    [386,104,340,266,'Dossier',[['alarm at 85%, trip at 95%',156],['above 85%, shut in wells',242],['the pump’s strainer was blocked',338]]],
    [822,1,358,205,'Lattice',['SWD is one water tank:','the reading is about it,','the symbol is it,','the procedure means it,','and SWD-P is the pump beside it.']],
    [822,272,316,98,'○ Planned',['Key facts copied to the tank,','each with its source and date.'],'plan'],
    [0,416,1180,60,'Seer','reads across them to answer a question about the tank']],
  line: [
    [[290,38,386,38],'',0,0],[[290,141,386,141],'',0,0],[[290,237,386,237],'',0,0],[[290,333,386,333],'',0,0],
    [[726,38,822,38],'same?',774,29,'two'],[[726,141,822,141],'same?',774,132,'two'],[[726,321,822,321],'copies',774,312,'plan'],[[980,272,980,206],'',0,0,'plan'],
    [[556,370,556,416],'',0,0],[[1160,206,1160,416],'',0,0]]},
  tall: {w: 340, h: 772, box: [
    [0,1,310,44,'Level of the tank','a reading','out'],[0,76,310,54,'Sigint','rings at 75%'],
    [0,158,310,44,'Drawing NF-PID-003','page 1','out'],[0,208,310,44,'Procedure NF-OP-012','page 1','out'],[0,258,310,44,'Work orders','row 40112','out'],
    [0,334,310,102,'Dossier',['alarm at 85%, trip at 95%','above 85%, shut in wells','the pump’s strainer was blocked']],
    [0,470,310,102,'Lattice',['SWD is one water tank, and','SWD-P is the pump beside it.','All of these mean them.']],
    [0,606,310,76,'○ Planned',['Key facts copied to the tank,','each with its source and date.'],'plan'],
    [0,714,310,56,'Seer','reads across them to answer']],
  line: [[[155,45,155,76],'',0,0],[[155,302,155,334],'',0,0],[[155,436,155,470],'same thing?',165,458,'two'],[[310,103,326,103,326,520,310,520],'',0,0,'two'],[[155,606,155,572],'',0,0,'plan']]}},
sites: {
  alt: 'A field site has its own Relay, Sigint and Dispatch, so it finds a problem, opens a case and pages someone with the link down. The hub has the other pieces. When the link drops, messages wait at the site, and commands wait for the link.',
  wide: {w: 1180, h: 402, box: [
    [0,1,500,270,'A site, on its own computer','','zone'],[24,58,200,186,'Your equipment',['and its','control system'],'out'],
    [276,58,200,50,'Sigint','finds it'],[276,126,200,50,'Dispatch','opens a case'],[276,194,200,50,'Relay','pages someone'],
    [0,330,500,70,'More sites','a house, an airport, another field','zone'],
    [800,1,380,399,'The hub','','zone'],[824,58,332,56,'Conn','sees every site'],[824,124,332,56,'Helm','checks and approves'],[824,190,332,56,'Lattice','one list of things'],[824,256,332,56,'Dossier','the documents'],[824,322,332,56,'Seer','looks across them']],
  line: [
    [[224,83,276,83],'',0,0],[[376,108,376,126],'',0,0],[[376,176,376,194],'',0,0],
    [[500,219,800,219],'alerts and cases go first',650,210],[[800,145,500,145],'commands wait for the link',650,136],
    [[500,365,800,365],'the same link',650,356,'two']],
  note: [650,238,'link down: messages wait here']},
  tall: {w: 340, h: 640, box: [
    [0,1,340,262,'A site, on its own computer','','zone'],[14,46,312,42,'Your equipment','','out'],[14,108,312,42,'Sigint','finds it'],[14,158,312,42,'Dispatch','opens a case'],[14,208,312,42,'Relay','pages someone'],
    [0,364,340,275,'The hub','','zone'],[14,404,312,40,'Conn','sees every site'],[14,450,312,40,'Helm','checks and approves'],[14,496,312,40,'Lattice','one list of things'],[14,542,312,40,'Dossier','the documents'],[14,588,312,40,'Seer','looks across them']],
  line: [[[170,88,170,108],'',0,0],[[24,263,24,364],'alerts and cases first;',34,290],[[316,364,316,263],'commands wait for it',306,349,'end']],
  note: [34,309,'they wait if the link is down','start']}},
command: {
  alt: 'A command passes six steps: asked for, allowed by a rule, inside limits, approved by people as the rule says, checked again and sent, and seen to work. It stops at the first one it fails. Each step goes into the record.',
  wide: {w: 1180, h: 246, box: [
    [0,1,170,98,'1 Asked',['by a person, a','case or an agent']],[202,1,170,98,'2 A rule?',['none for it','means no']],[404,1,170,98,'3 In limits?',['and every','interlock holds']],[606,1,170,98,'4 Approved',['by people, as','the rule says']],[808,1,170,98,'5 Sent',['checked once','more first']],[1010,1,170,98,'6 Seen',['the equipment','shows it']],
    [202,140,574,42,'Refused, with the reason','','no'],[0,204,1180,41,'The record: every step, who and when. A later change shows.','','zone']],
  line: [[[170,50,202,50],'',0,0],[[372,50,404,50],'',0,0],[[574,50,606,50],'',0,0],[[776,50,808,50],'',0,0],[[978,50,1010,50],'',0,0],[[287,99,287,140],'',0,0,'no'],[[489,99,489,140],'',0,0,'no'],[[691,99,691,140],'',0,0,'no']]},
  tall: {w: 340, h: 546, box: [
    [0,1,250,56,'1 Asked','a person, case or agent'],[0,82,250,56,'2 A rule?','none for it means no'],[0,163,250,56,'3 In limits?','every interlock holds'],[0,244,250,56,'4 Approved','by people, as the rule says'],[0,325,250,56,'5 Sent','checked once more first'],[0,406,250,56,'6 Seen','the equipment shows it'],
    [280,82,60,218,'No','','no'],[0,486,340,59,'The record',['every step, who and when'],'zone']],
  line: [[[125,57,125,82],'',0,0],[[125,138,125,163],'',0,0],[[125,219,125,244],'',0,0],[[125,300,125,325],'',0,0],[[125,381,125,406],'',0,0],[[250,110,280,110],'',0,0,'no'],[[250,191,280,191],'',0,0,'no'],[[250,272,280,272],'',0,0,'no']]}},
};
const drawDiagram = (name, tall) => {
  const d = DIAGRAMS[name], v = d[tall ? 'tall' : 'wide'], T = tall ? 14 : 16, U = tall ? 12.5 : 14, id = name + (tall ? 't' : 'w');
  const tone = {plan: '#a2a5af', no: '#ff8079'}, e = s => s.replace(/&/g, '&amp;');
  const lines = v.line.map(([p, t, x, y, k]) => {
    const c = tone[k] || '#36e8ff', m = k == 'no' ? 'n' : k == 'plan' ? 'p' : 'a', pts = p.reduce((s, n, i) => s + (i % 2 ? ',' : ' ') + n, '').trim();
    const at = k == 'up' ? `transform="rotate(-90 ${x} ${y})" x="${x}" y="${y}" text-anchor="middle"` : `x="${x}" y="${y}" text-anchor="${k == 'end' ? 'end' : p[1] == p[3] ? 'middle' : 'start'}"`;
    return `<polyline points="${pts}" fill="none" stroke="${c}" stroke-width="1.5" ${k == 'plan' ? 'stroke-dasharray="5 5"' : ''} marker-end="url(#${m}${id})" ${k == 'two' ? `marker-start="url(#${m}${id})"` : ''}/>` + (t ? `<text ${at} fill="#cfd1d8" font-size="${U}">${e(t)}</text>` : '');
  }).join('');
  const boxes = v.box.map(([x, y, w, h, t, s, k]) => {
    const own = !k, n = t.toLowerCase(), pic = own && /^[a-z]+$/.test(n), g = tall ? 30 : 40, tx = x + 14 + (pic ? g + 10 : 0), l = [].concat(s || []);
    const many = l.length > 1 || k == 'zone', row = tall ? 17 : 22, inline = !many && l.length && h < 48;
    const y0 = k == 'zone' && h > 80 ? y + (tall ? 24 : 32) : many ? y + (tall ? 24 : 30) : l.length && !inline ? y + h / 2 - 3 : y + h / 2 + 5;
    const st = {out: 'fill="#111217" stroke="#a2a5af" stroke-dasharray="2 4"', plan: 'fill="none" stroke="#a2a5af" stroke-dasharray="5 5"', zone: 'fill="#14161b" stroke="#4a4f59"', no: 'fill="none" stroke="#ff8079"'}[k] || 'fill="#181b1f" stroke="#4a4f59"';
    return `<rect x="${x + .75}" y="${y}" width="${w - 1.5}" height="${h}" rx="6" ${st} stroke-width="1.5"/>` +
      (pic ? `<image href="${n}.webp" x="${x + 10}" y="${many ? y + 10 : y + h / 2 - g / 2}" width="${g}" height="${g}"/>` : '') +
      `<text x="${tx}" y="${y0}" font-size="${T}" font-weight="700" fill="${tone[k] || '#f3f1ee'}">${e(t)}</text>` +
      l.map((q, i) => [].concat(q)).map(([q, abs], i) => `<text x="${inline ? x + w - 12 : tx}" y="${abs || inline ? abs || y0 : y0 + (tall ? 17 : 21) + i * row}" ${inline ? 'text-anchor="end"' : ''} font-size="${U}" fill="#a2a5af">${e(q)}</text>`).join('');
  }).join('');
  const mk = (m, c) => `<marker id="${m}${id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="${c}"/></marker>`;
  const n = v.note, note = n ? `<text x="${n[0]}" y="${n[1]}" text-anchor="${n[3] || 'middle'}" font-size="${U}" fill="#fbbf24">${n[2]}</text>` : '';
  return `<svg viewBox="0 0 ${v.w} ${v.h}" role="img" aria-label="${d.alt}" font-family="JetBrains Mono, ui-monospace, monospace"><defs>${mk('a', '#36e8ff')}${mk('p', '#a2a5af')}${mk('n', '#ff8079')}</defs>${boxes}${lines}${note}</svg>`;
};
