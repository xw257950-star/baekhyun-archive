// Garment pieces use the same local coordinates as each plush character.
function knit(path, color, stitch = '#ffffff55', rule = 'nonzero') {
 const piece = new Path2D(path);
 ctx.fillStyle = color;
 ctx.fill(piece, rule);
 ctx.save();
 ctx.clip(piece, rule);
 ctx.strokeStyle = stitch;
 ctx.lineWidth = 1.5;
 for (let y = -270; y < 160; y += 9) {
  for (let x = -180; x < 185; x += 9) {
   const dx = (Math.round(y / 9) % 2) * 4;
   ctx.beginPath();
   ctx.moveTo(x + dx - 3, y - 2);
   ctx.lineTo(x + dx, y + 2);
   ctx.lineTo(x + dx + 3, y - 2);
   ctx.stroke();
  }
 }
 ctx.restore();
 ctx.strokeStyle = '#76637a';
 ctx.lineWidth = 2;
 ctx.stroke(piece);
}
function ribbon(x, y, color) {
 ctx.save();ctx.translate(x,y);
 shape('M0 0 C-34 -27 -39 -5 -28 10 Q-13 16 0 2 Q20 19 31 6 Q42 -17 0 0Z', color);
 oval(0,1,6,7,color);
 shape('M-3 6 Q-3 20 -16 26 M4 6 Q15 19 21 22',null,color,5);
 ctx.restore();
}
function littleFlower(x,y) {
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;oval(x+Math.cos(a)*10,y+Math.sin(a)*10,8,8,'#f3b197')}
 oval(x,y,6,6,'#f7d871');
}
function outfitBody(i, style) {
 ctx.save();
 const wide = i ? 1.22 : 1;
 ctx.scale(wide,1);
 if (style === 4) {
  knit('M-55 19 Q0 41 55 19 L64 60 Q48 92 0 88 Q-47 91 -65 60Z','#a6d9e7');
  shape('M-56 21 Q0 44 56 21 M-62 57 Q0 102 61 57',null,'#e7e69b',9);
  ribbon(0,38,'#e7b8d9');
 } else if (style === 5) {
  const onesie=i?'M-89 8 Q0 39 89 8 L101 61 L85 88 L75 133 Q45 159 17 128 L10 94 L-14 94 L-20 133 Q-62 159 -83 128 L-91 79 L-104 61Z':'M-64 17 Q0 42 66 16 L76 73 L67 130 Q38 151 17 132 L5 112 L-12 133 Q-49 151 -70 128 L-77 67Z';
  knit(onesie,'#3d3b43','#ffffff24');
  knit('M-70 34 Q0 58 70 34 L72 66 Q0 87 -72 64Z','#fffaf0','#c9c6ca77');
  shape('M-57 26 Q0 45 57 26',null,'#302f35',10);
 } else if (style === 6) {
  shape('M-50 20 L34 65',null,'#d9bd77',9);
  knit('M21 56 Q22 46 40 49 Q63 44 65 66 L64 88 Q48 99 28 88Z','#efdda2');
  oval(37,68,2,3,ink);oval(53,68,2,3,ink);
  shape('M42 77 q4 5 8 0',null,ink,2);
 }
 ctx.restore();
}
function outfitHood(i, style) {
 ctx.save();
 // A wider opening follows Kkuru Jam's horizontal face.
 ctx.scale(i ? 1.15 : 1,1);
 const outer='M-129 -55 Q-142 -107 -111 -149 Q-70 -190 0 -184 Q79 -185 117 -141 Q145 -98 131 -43 Q135 6 96 21 Q0 46 -101 18 Q-138 4 -129 -55Z';
 const hole=i?'M-99 -80 Q-98 -111 0 -110 Q99 -110 99 -79 L99 -42 Q94 -9 0 -8 Q-100 -8 -99 -42Z':'M-98 -82 Q-99 -122 0 -119 Q99 -120 99 -81 L99 -39 Q96 -6 0 -5 Q-98 -7 -98 -40Z';
 {
  const color=style===4?'#e9eaa5':style===5?'#fffaf0':'#f4e2a6';
  if(style===4){
   ctx.save();ctx.rotate(-.18);knit('M-94 -154 Q-132 -163 -125 -217 Q-123 -249 -101 -251 Q-72 -251 -73 -216 L-70 -169Z','#92d8ed');ctx.restore();
   ctx.save();ctx.rotate(.17);knit('M66 -170 Q58 -207 72 -240 Q88 -269 106 -249 Q124 -229 112 -198 L101 -166Z','#e995c6');ctx.restore();
  }
  if(style===5){oval(-99,-156,31,33,'#34353a');oval(99,-156,31,33,'#34353a')}
  if(style===6){
   knit('M-110 -140 Q-160 -156 -164 -95 Q-175 -30 -141 -16 Q-107 -10 -104 -61Z','#c9a06e');
   knit('M108 -140 Q157 -155 164 -93 Q174 -28 143 -17 Q108 -10 106 -60Z','#c9a06e');
  }
  knit(outer+' '+hole,color,'#ffffff70','evenodd');
  shape(hole,null,style===5?'#e0d9d2':'#d5bd8a',4);
  if(style===4){
   littleFlower(75,-159);
   oval(-39,-154,4,5,'#8bc6d9');oval(38,-153,4,5,'#8bc6d9');
   shape('M-8 -148 q8 8 17 0',null,'#cf9b85',2);
  }
  if(style===5){oval(-29,-153,10,15,'#36343c');oval(29,-153,10,15,'#36343c');oval(0,-134,6,6,'#36343c')}
  if(style===6){
   knit('M-28 -182 Q-36 -216 -16 -231 Q6 -251 23 -225 Q42 -201 25 -182Z','#fffaf1','#d4d0ca66');
   ribbon(0,-184,'#eebbc8');
  }
 }
 ctx.restore();
}
