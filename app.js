const el=id=>document.getElementById(id);
const eras=[
['City Lights','2019.07.10','韩国迷你一辑','UN Village','低音与松弛的切分节拍勾出深夜街景。伯贤把人声放得很近，让这张个人出道专辑带上私语般的亲密感。','#b1bdd5','2-zHEsyxwYw','UN Village','KBS Music Bank · 2019.07.12'],
['Delight','2020.05.25','韩国迷你二辑','Candy','弹跳的合成器和轻快的 R&B 律动，让音色像糖果一样变换。听主打歌时，可以留意副歌里层层叠起的和声。','#f0bcbe','KXjtFm6GK6w','Candy','SBS 人气歌谣 · 2020.06.07'],
['BAEKHYUN','2021.01.20','日本迷你一辑','Get You Alone','日本首张同名迷你专辑以爱情的不同侧面串联曲目。主打歌用复古的放克律动，衬出带着俏皮感的演唱。','#c6ceaf','uqcZUIUb7fk','Get You Alone','SMTOWN · 官方音乐录像'],
['Bambi','2021.03.30','韩国迷你三辑','Bambi','吉他与雨夜意象贯穿主打曲，真假声的转换格外醒目。收录曲《All I Got》则把高音和即兴转音推到台前。','#a9b5b5','6k_HJdxqVT4','All I Got','Reverie [dot] · 2025 巡演舞台'],
['Hello, World','2024.09.06','韩国迷你四辑','Pineapple Slice','厚实的贝斯托住轻盈的人声。主打曲把甜味意象写进带有张力的节奏里，呈现更鲜明的舞台感。','#efc18f','Fx4LWZLw8bg','Pineapple Slice','KBS Music Bank · 2024.09.06'],
['Essence of Reverie','2025.05.19','韩国迷你五辑','Elevator','围绕现实与遐想展开的作品。沿着《Elevator》的律动进入唱片，再听《Chocolate》里更柔软、贴近耳边的声线。','#d8b8df','kYope9Z4NRc','Elevator','KBS Music Bank · 2025.05.23']
];
function selectEra(i){
 const [name,date,edition,song,desc,color]=eras[i];
 el('name').textContent=name;
 const cover=el('album-cover');
 cover.src='covers/'+['city-lights','delight','baekhyun','bambi','hello-world','essence-of-reverie'][i]+'.jpg';
 cover.alt=name+' 专辑封面';
 el('date').textContent=date+'　/　'+edition;el('desc').textContent=desc;
 el('song').textContent='主打曲 · '+song;document.querySelector('.sleeve').style.setProperty('--tone',color);
 mark('tabs',i);selectStage(i);
}
function selectStage(i){
 const [,,,,,,id,title,source]=eras[i];mark('playlist',i);
 el('perfTitle').textContent=title;el('perfDesc').textContent=source;el('perfType').textContent=i===2?'MUSIC VIDEO':'LIVE STAGE';
 el('external').href='https://www.youtube.com/watch?v='+id;
 const domestic = {
  2: ['https://www.bilibili.com/video/BV13a4y1H7Ck/', 'B站观看 · Get You Alone'],
  3: ['https://www.bilibili.com/video/BV1tvrEBiEx6/', 'B站观看 · All I Got'],
  0: ['https://www.bilibili.com/video/BV1Ht411L7r4/', 'B站观看 · UN Village 舞台'],
  1: ['https://www.bilibili.com/video/BV1ck4y1z7h2/', 'B站观看 · Candy 200607 打歌舞台'],
  4: ['https://www.bilibili.com/video/BV13a4y1H7Ck/', 'B站观看 · Pineapple Slice 舞台'],
  5: ['https://www.bilibili.com/video/BV1tvrEBiEx6/', 'B站观看 · Elevator 舞台']
 }[i];
 const domesticLink = el('bilibili-stage');
 domesticLink.hidden = !domestic;
 domesticLink.removeAttribute('href');
 domesticLink.textContent = '';
 if (domestic) {
  domesticLink.href = domestic[0];
  domesticLink.textContent = domestic[1];
 }

 const button=document.createElement('button');button.className='poster';button.setAttribute('aria-label','播放 '+title);
 button.style.setProperty('--poster','url(https://i.ytimg.com/vi/'+id+'/hqdefault.jpg)');button.innerHTML='<span>▶</span>';
 button.onclick=()=>{const frame=document.createElement('iframe');frame.title=title+' · '+source;frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';frame.allowFullscreen=true;el('player').replaceChildren(frame)};
 el('player').replaceChildren(button);
}
function mark(id,i){[...el(id).children].forEach((button,n)=>button.setAttribute('aria-pressed',String(i===n)))}
eras.forEach((e,i)=>{for(const [id,title,fn] of [['tabs',e[0],selectEra],['playlist',e[7],selectStage]]){const b=document.createElement('button');b.textContent=title;b.onclick=()=>fn(i);el(id).append(b)}});
const facts=[['出生地','韩国 · 京畿道富川市'],['出生日期','1992.05.06'],['血型 / 星座','O 型 / 金牛座'],['喜欢的食物','草莓、披萨'],['宠物','梦龙'],['EXO 超能力设定','光'],['首次公开','2012.01.30'],['出道日期','2012.04.08'],['所属团体 / 小分队','EXO、EXO-K、EXO-CBX、SuperM']];
facts.forEach(([k,v])=>{const row=document.createElement('div');row.innerHTML='<small>'+k+'</small><b>'+v+'</b>';el('facts').append(row)});
const accounts = [
 ['Instagram', 'baekhyunee_exo', 'https://www.instagram.com/baekhyunee_exo/'],
 ['X · 个人', 'B_hundred_Hyun', 'https://x.com/B_hundred_Hyun'],
 ['微博 · 个人', 'baekhyunee7', 'https://weibo.com/u/6033930155'],
 ['微博 · 官方', 'INB100_BAEKHYUN', 'https://weibo.com/u/7918730710'],
 ['抖音', 'INB100_BAEKHYUN', 'https://www.douyin.com/user/MS4wLjABAAAA7OBDhwUL8Vgrp7-9u3vqYUUIXPFUGeMttnZLV8GJmU-TTQueLA4_2mwzxYqn6lRC'],
 ['哔哩哔哩', 'INB100_BAEKHYUN', 'https://space.bilibili.com/3546673819158809'],
 ['X · 官方', 'BAEKHYUN_INB100', 'https://x.com/BAEKHYUN_INB100'],
 ['X · 日本', '_baekhyun_JP', 'https://x.com/_baekhyun_JP']
];
accounts.forEach(([platform, name, url]) => {
 const row = document.createElement('div');
 const label = document.createElement('small');
 label.textContent = platform;
 const account = document.createElement('a');
 account.textContent = name;
 account.href = url;
 account.target = '_blank';
 account.rel = 'noopener noreferrer';
 account.setAttribute('aria-label', platform + '：' + name);
 row.append(label, account);
 el('accounts').append(row);
});
document.querySelector('.enter').onclick=()=>location.hash='cover';
function route(){const target=location.hash.slice(1);const inside=['cover','profile','eras','stages','social','tips','tours'].includes(target);el('welcome').hidden=inside;el('archive').hidden=!inside;if(inside)requestAnimationFrame(()=>el(target).scrollIntoView({behavior:'instant'}));else {if(el('player').querySelector('iframe'))selectStage([...el('playlist').children].findIndex(b=>b.getAttribute('aria-pressed')==='true'));window.scrollTo({top:0,behavior:'instant'})}}
selectEra(5);route();addEventListener('hashchange',route);
