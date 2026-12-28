// Draws the Ops OS logo: amber pixel letters on a terminal, with a block cursor.
// node scripts/ops-os-logo.js   writes ops-os/logo.svg, logo-light.svg, icon.svg and icon-small.svg
const fs=require('fs');
const G={o:['.#####.','##...##','##...##','##...##','##...##','##...##','##...##','.#####.'],p:['######.','##...##','##...##','##...##','##...##','##...##','##...##','######.','##.....','##.....','##.....'],s:['.######','##.....','##.....','.#####.','.....##','.....##','.....##','######.']};
// row colors go by absolute scan line 0..13, so stripes run across letters and cursor alike
const bars=(rows,x0,r0,f,gap)=>rows.map((r,j)=>[...r.matchAll(/#+/g)].map(m=>{const h=10*(1-gap);return`<rect x="${x0+m.index*10}" y="${((r0+j)*10+5*gap).toFixed(2)}" width="${m[0].length*10}" height="${h.toFixed(2)}" rx="${(h/2.4).toFixed(2)}" fill="${f(r0+j)}"/>`}).join('')).join('');
const word=(i,c,gap)=>{let x=0,o='';for(const q of 'ops'){o+=bars(G[q],x,3,i,gap);x+=90}o+=bars(Array(11).fill('#######'),x+4,0,c,gap);x+=98;for(const q of 'os'){o+=bars(G[q],x,3,i,gap);x+=90}return{o,w:x-20,h:140}};
let u=0;const glow=(s,b,o)=>{const i='g'+u++;return`<defs><filter id="${i}" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="${b}" result="a"/><feGaussianBlur in="SourceGraphic" stdDeviation="${b*3}" result="c"/><feComponentTransfer in="a" result="a1"><feFuncA type="linear" slope="${o}"/></feComponentTransfer><feComponentTransfer in="c" result="c1"><feFuncA type="linear" slope="${o*.7}"/></feComponentTransfer><feMerge><feMergeNode in="c1"/><feMergeNode in="a1"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${i})">${s}</g>`};
const V=(i,c,z,gap,g)=>{const w=word(i,c,gap);return`<svg viewBox="0 0 ${w.w} ${w.h}" style="height:${z}px;overflow:visible">${g?glow(w.o,4,g):w.o}</svg>`};
const q=`M20 13Q128 -5 236 13Q252 15 252 41Q260 128 252 215Q252 241 236 243Q128 261 20 243Q4 241 4 215Q-4 128 4 41Q4 15 20 13Z`;
const icon=(i,c,bg,s)=>{const t=s<20,n=s<40,b=bars(G.o,0,3,i,n?0:.28)+bars(Array(11).fill('######'),86,0,c,n?0:.28),k='r'+u++;return`<svg viewBox="0 0 256 256" style="height:${s}px"><defs><radialGradient id="${k}" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient></defs><path d="${q}" fill="url(#${k})" stroke="#6a7079" stroke-width="6"/><g transform="translate(${t?34:46} ${t?52:68}) scale(${t?1.28:1.12})">${n?b:glow(b,4,.9)}</g></svg>`};
const f=c=>()=>c;
const N={amber:{i:f('#ffb52e'),c:f('#ffd98a'),li:f('#7a4300'),lc:f('#e08a00'),bg:['#3a2303','#0d0801']}};
const D=__dirname+'/../ops-os/',c=N.amber;
const x=(s,w)=>s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ops OS" ').replace(/ style="[^"]*"/,w);
const pad=s=>s.replace(/viewBox="0 0 (\d+) (\d+)"/,(m,a,b)=>`viewBox="-30 -30 ${+a+60} ${+b+50}" width="${+a+60}" height="${+b+50}"`);
fs.writeFileSync(D+'logo.svg',pad(x(V(c.i,c.c,140,.28,.9),'')));
fs.writeFileSync(D+'logo-light.svg',pad(x(V(c.li,c.lc,140,.2,0),'')));
fs.writeFileSync(D+'icon.svg',x(icon(c.i,c.c,c.bg,64),''));
fs.writeFileSync(D+'icon-small.svg',x(icon(c.i,c.c,c.bg,18),''));
