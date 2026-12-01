(()=>{
const get=id=>document.getElementById(id),dialog=get('song-room'),slot=get('media-slot');
let song='',url='',video=null,cues=[],active=-1,revision=0;
function clearMedia(){if(video)video.pause();slot.replaceChildren();video=null;if(url)URL.revokeObjectURL(url);url=''}
function showOfficial(button){
 clearMedia();
 const id=button.dataset.video;
 const frame=document.createElement('iframe');
 frame.title=song+' · 边伯贤与林俊杰官方舞台';
 frame.src='https://player.bilibili.com/player.html?bvid='+id+'&autoplay=0';
 frame.allowFullscreen=true;frame.allow='encrypted-media; picture-in-picture';slot.append(frame);
 const link=get('song-external');link.href='https://www.bilibili.com/video/'+id+'/';link.textContent='在B站观看完整舞台';
}
function mark(index){const rows=get('lines').children;for(let i=0;i<rows.length;i++)rows[i].classList.toggle('active',i===index);if(index>=0){const box=get('lines');box.scrollTop+=rows[index].getBoundingClientRect().top-box.getBoundingClientRect().top-box.clientHeight/2+rows[index].clientHeight/2}}
function sync(){if(!video)return;let index=-1;for(let n=0;n<cues.length&&cues[n].t<=video.currentTime;n++)index=n;if(index!==active){active=index;mark(index)}}
document.querySelectorAll('.song-open').forEach(b=>b.onclick=()=>{
 revision++;song=b.dataset.song;get('song-title').textContent=song;cues=[];get('lines').replaceChildren();get('captions').value=get('recording').value='';get('caption-status').textContent='';dialog.querySelector('details').open=false;showOfficial(b);dialog.showModal()
});
dialog.onclose=()=>{revision++;clearMedia()};
get('recording').onchange=e=>{const file=e.target.files[0];if(!file)return;clearMedia();url=URL.createObjectURL(file);video=document.createElement('video');video.controls=true;video.playsInline=true;video.src=url;slot.append(video);video.ontimeupdate=video.onseeked=sync;active=-1;mark(-1);get('song-external').textContent='在B站观看完整舞台原舞台'};
get('captions').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;const stamp=++revision,raw=await f.text();if(stamp!==revision)return;
 const offset=Number(raw.match(/\[offset:([+-]?\d+)\]/i)?.[1]||0)/1000;
 const lines=[];for(const row of raw.split(/\r?\n/)){const tags=[...row.matchAll(/\[(\d+):(\d{2})(?:[.:](\d{1,3}))?\]/g)];const text=row.replace(/\[[^\]]*\]/g,'').trim();if(text)for(const tag of tags)lines.push({t:Number(tag[1])*60+Number(tag[2])+Number('0.'+(tag[3]||0))-offset,text})}
 cues=lines.sort((a,b)=>a.t-b.t);get('lines').replaceChildren(...cues.map(c=>{const p=document.createElement('p');p.textContent=c.text;return p}));active=-1;sync();get('caption-status').textContent=cues.length?'已读取 '+cues.length+' 行中文时间轴。':'未找到时间戳，请使用 [00:12.30] 歌词 格式。'
};
})();
