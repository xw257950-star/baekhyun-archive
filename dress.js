const canvas=document.getElementById('look'), ctx=canvas.getContext('2d');
const names=['特来骑','咕噜酱'];
const wardrobe={
 '头部':['不佩戴','海蓝贝雷帽','樱桃发夹','奶油金蝴蝶结','花小兔帽','熊猫帽','布丁狗长耳帽'],
 '上衣':['原造型','深海蓝','云朵白','丁香紫','花小兔围兜','熊猫连体衣','布丁狗斜挎包'],
 '小物件':['不佩戴','舞台同风银链','舞台同风耳麦'],
 '应援道具':['不佩戴','爱丽应援棒','爱丽灯牌']
};
const looks=[{},{}];let character=0,category='头部';
const ink='#50465e';
function shape(path,fill,stroke=ink,width=3){
 const p=new Path2D(path);if(fill){ctx.fillStyle=fill;ctx.fill(p)}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
}
function oval(x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
function label(t,x,y,size,color){ctx.fillStyle=color;ctx.font=size+'px system-ui,sans-serif';ctx.textAlign='center';ctx.fillText(t,x,y)}
function plush(i){
 ctx.save();ctx.translate(i?689:308,405);ctx.lineJoin='round';ctx.lineCap='round';
 const outfit=looks[i];
 oval(0,148,124,14,'#c8d9e8');
 if(i===0){
 shape('M-63 12 Q-112 4 -111 40 Q-106 65 -78 52 L-69 119 Q-76 151 -43 149 Q-19 150 -9 138 Q12 140 28 137 Q42 155 67 146 Q82 136 70 114 L81 54 Q107 65 114 42 Q120 20 82 10Z','#fff8ed');
 shape('M-111 -55 Q-126 -88 -111 -125 Q-109 -170 -82 -171 Q-60 -175 -50 -145 Q-15 -155 37 -147 Q46 -178 71 -176 Q99 -177 105 -142 Q128 -110 120 -65 Q119 -14 81 4 Q11 46 -67 13 Q-107 0 -111 -55Z','#eac394');
 oval(-82,-148,14,12,'#fff5df');oval(73,-150,14,13,'#fff5df');oval(4,-28,72,39,'#fff8ed');
 oval(-42,-70,6,9,ink);oval(48,-71,6,9,ink);shape('M-7 -47 Q0 -56 5 -49 M0 -52 L6 -42',null);
 }else{
 shape('M-125 -18 Q-134 -55 -105 -81 Q-120 -145 -91 -151 Q-71 -153 -44 -128 Q-9 -139 38 -128 Q86 -162 103 -143 Q112 -123 101 -85 Q143 -47 133 3 Q155 49 122 62 L94 60 Q99 135 67 144 Q28 159 12 117 L4 81 Q-13 75 -20 91 Q-24 149 -62 150 Q-101 149 -102 101 L-99 55 Q-147 64 -145 25Z','#c9a2df');
 oval(-1,-50,96,56,'#ffecdf');oval(-62,-35,15,8,'#f1b7be');oval(57,-34,15,8,'#f1b7be');
 shape('M-64 -66 Q-54 -45 -27 -57 M-56 -54 l-5 8 M26 -58 Q47 -43 59 -65 M50 -54 l5 7 M-9 -43 q7 10 13 0 q5 7 11 3',null);
 }
 const shirt=outfit['上衣']||0;
 if(shirt > 0 && shirt < 4){
  const cut=i?'M-96 -1 Q-66 20 0 18 Q54 19 91 -4 Q121 -2 135 23 L126 45 L97 40 L94 64 Q65 77 1 70 Q-58 78 -99 62 L-101 39 L-129 44 L-139 24 Q-127 4 -96 -1Z':'M-67 15 Q-24 41 8 32 Q40 32 66 12 Q88 12 104 24 L97 44 L77 39 L71 100 Q10 116 -69 102 L-77 40 L-98 45 L-104 26 Q-92 16 -67 15Z';
  shape(cut,['','#436a91','#fffdfa','#aa92c5'][shirt]);
  shape(i?'M-85 5 Q-9 47 82 4 M-89 58 Q0 73 84 60':'M-59 21 Q4 53 59 19 M-64 96 Q0 106 65 94',null,'#b9cfe1',3);
 }
 if(shirt>=4)outfitBody(i,shirt);
 if(!i&&!shirt){shape('M62 28 L-22 85',null,'#977285');shape('M-44 77 Q-64 66 -67 88 Q-65 108 -44 117 Q-20 102 -20 85 Q-21 69 -44 77Z','#e66e79');shape('M-55 77 l6 -9 5 8 8 -7 0 11', '#74a682')}
 const head=outfit['头部'];
 if(head>=4)outfitHood(i,head);
 if(head===1){
  ctx.save();ctx.translate(i?18:10,i?-127:-145);ctx.rotate(i?.12:-.12);
  shape('M-90 2 C-116 -14 -81 -48 -36 -50 C-9 -68 47 -56 76 -42 C108 -29 87 -7 66 0 Q-6 17 -90 2Z','#6983a2');
  shape('M-85 -1 Q-16 9 69 -8 L64 3 Q-7 22 -80 9Z','#405c7a');
  shape('M-13 -53 q-4 -11 3 -13',null,'#405c7a',5);ctx.restore();
 }
 if(head===2){shape('M59 -115 Q64 -145 90 -148 Q78 -132 81 -110',null,'#628e73',5);oval(58,-111,12,13,'#dc6278');oval(81,-106,12,13,'#ed8091')}
 if(head===3)shape('M-75 -124 Q-117 -157 -111 -114 Q-121 -88 -76 -111 Q-42 -81 -42 -113 Q-37 -147 -75 -124Z','#ffd48b');
 if(outfit['小物件']===1){shape('M-56 20 Q-17 91 52 20',null,'#78899e',6);shape('M-56 18 Q-17 86 52 18',null,'#e6efff',3);oval(0,59,6,9,'#c2d5e8')}
 if(outfit['小物件']===2){shape('M95 -81 Q113 -22 46 -27',null,'#435269',5);oval(40,-27,13,6,'#35475d')}
 if(outfit['应援道具']){ctx.save();ctx.translate(i?134:-109,44);ctx.rotate(i?.2:-.2);
 if(outfit['应援道具']===1){
  shape('M-10 -45 L11 -45 L8 30 Q0 34 -8 30Z','#fffefa','#9ba9b7',2);
  shape('M-8 27 L8 27 L7 33 L-7 33Z','#c9d1da','#a1adba',1);
  shape('M-22 -116 L22 -116 L44 -79 L22 -43 L-22 -43 L-44 -79Z','#fafcff','#8397a9',3);
  shape('M-19 -110 L19 -110 L37 -79 L19 -49 L-19 -49 L-37 -79Z','#e6eef3','#b5c3cd',2);
  shape('M-18 -108 L18 -50 M18 -108 L-18 -50 M-35 -79 L-3 -79 M4 -79 L34 -79 M-28 -82 L-18 -100 L-8 -83Z M9 -76 L19 -58 L29 -76Z',null,'#a0b1c0',2);
  oval(0,-30,3,3,'#ced7de');
 }
 else{shape('M0 12 L0 -49',null,'#698199',12);ctx.fillStyle='#36577a';ctx.fillRect(-62,-102,124,54);label('爱丽 ♥',0,-66,25,'#fff1fb')}ctx.restore()}
 ctx.restore();
}
function draw(){
 const bg=ctx.createLinearGradient(0,0,1000,830);bg.addColorStop(0,'#f7fbff');bg.addColorStop(1,'#d7e6f7');ctx.fillStyle=bg;ctx.fillRect(0,0,1000,830);
 label('BAEKHYUN’S WORLD',500,90,24,'#496881');label('✧',130,200,43,'#a2c0dc');label('✧',865,258,34,'#a7bdd5');
 plush(0);plush(1);label(names[0],308,617,29,ink);label(names[1],689,617,29,ink);
 const dressed=looks.some(look=>Object.values(look).some(Boolean));
 label(dressed?'今天特来骑和咕噜酱一起去赴伯贤的约✨':'特来骑 & 咕噜酱的赴约合照',500,751,32,'#244664');
}
function options(id,labels,selected,choose){
 const box=document.getElementById(id);box.replaceChildren(...labels.map((text,i)=>{
  const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',i===selected);b.onclick=()=>{choose(i);render();document.getElementById(id).children[i].focus()};return b
 }));
}
function render(){
 options('who',names,character,i=>character=i);const keys=Object.keys(wardrobe);
 options('categories',keys,keys.indexOf(category),i=>category=keys[i]);
 options('items',wardrobe[category],looks[character][category]||0,i=>looks[character][category]=i);
 options('sets',['花小兔','熊猫','布丁狗'],(looks[character]['头部']===looks[character]['上衣']?(looks[character]['头部']||0)-4:-1),i=>{looks[character]['头部']=i+4;looks[character]['上衣']=i+4});
 draw();document.getElementById('feedback').textContent='';
}
document.getElementById('reset').onclick=()=>{looks.splice(0,2,{},{});character=0;category='头部';render();document.getElementById('feedback').textContent='已恢复两只玩偶的初始造型。'};
document.getElementById('save').onclick=()=>canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Cherry-赴约搭配.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);document.getElementById('feedback').textContent='搭配图已生成。'},'image/png');
render();
