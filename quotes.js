const quoteCards=[
 {line:'我想成为爱丽的盾牌。',source:'粉丝供稿，场次待考',file:'shield.png'},
 {line:'山海有隔，爱却可抵。',source:'澳门 WIEA 微博国际娱乐盛典',file:'mountains.png'}
];
const dialog=document.querySelector('.quote-pop'),picked=document.getElementById('picked');
let last=-1;
function drawCard(){
 const available=quoteCards.map((_,i)=>i).filter(i=>i!==last);
 last=available[Math.floor(Math.random()*available.length)];
 const card=quoteCards[last];picked.src=card.file;picked.alt=card.line+' '+card.source;
 document.getElementById('download-quote').href=card.file;
 document.getElementById('copy-status').textContent='';
 if(!dialog.open)dialog.showModal();
}
document.getElementById('draw-quote').onclick=drawCard;
document.getElementById('again').onclick=drawCard;
document.getElementById('copy-quote').onclick=async()=>{
 const line=quoteCards[last].line;
 try{await navigator.clipboard.writeText(line);document.getElementById('copy-status').textContent='已复制语录。'}
 catch{document.getElementById('copy-status').textContent='请长按或选中复制：'+line}
};
