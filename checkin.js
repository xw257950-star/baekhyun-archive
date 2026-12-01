const regionNames=['国内打卡','韩国打卡','海外打卡'];
const photos={
 '上海':{file:'shanghai-yubaoxuan',caption:'上海御宝轩 · 伯贤同款机位',credit:'用户提供'},
 '澳门':{file:'macau',caption:'澳门大赛车博物馆 · 实景',source:'https://mgpm.macaotourism.gov.mo/en/about/brief-introduction',credit:'澳门旅游局'},
 '重庆':{file:'chongqing',caption:'白象居 · 实景',source:'https://hk.trip.com/moments/detail/chongqing-158-141631960/',credit:'Trip.com'},
 '首尔':{file:'seoul',caption:'首尔汉江与N首尔塔 · 城市风景',source:'https://m.hdec.kr/kr/newsroom/news_view.aspx?NewsListType=news_clist&NewsSeq=1210&NewsType=JOURNAL',credit:'现代建设'},
 '富川':{file:'bucheon',caption:'富川上洞湖水公园 · 城市风景',source:'https://plus.hankyung.com/apps/newsinside.view?aid=202408078172h&sns=y',credit:'韩国经济'},
 '济州岛':{file:'jeju',caption:'济州岛海岸 · 城市风景',source:'https://littleholidays.net/blog/jeju-where-to-stay/',credit:'Little Holidays'},
 '马德里':{file:'madrid',caption:'Fernán Gómez文化中心 · 实景',source:'https://viajaramadrid.es/cultura/centro-cultural-de-la-villa/',credit:'Viajar a Madrid'}
};
const get=id=>document.getElementById(id);
let region='国内打卡',city='全部城市',category='全部类型';
function node(tag,text,className){const e=document.createElement(tag);if(text)e.textContent=text;if(className)e.className=className;return e}
function link(text,href){const a=node('a',text);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a}
function imageFigure(photo){
 const f=node('figure'),im=node('img');im.src='places/'+photo.file+'.webp';im.alt=photo.caption;im.loading='lazy';im.width=1200;im.height=800;
 im.onerror=()=>{f.hidden=true};
 const caption=node('figcaption');caption.append(node('span',photo.caption),photo.source?link('图源 / '+photo.credit,photo.source):node('span','图源 / '+photo.credit));f.append(im,caption);return f
}
function chips(id,values,active,select){
 get(id).replaceChildren(...values.map(value=>{const b=node('button',value);b.setAttribute('aria-pressed',value===active);b.onclick=()=>select(value);return b}))
}
function updateControls(){
 chips('regions',regionNames,region,value=>{region=value;city='全部城市';category='全部类型';get('query').value='';updateControls();render()});
 const cities=[...new Set(places.filter(p=>p.region===region).map(p=>p.city))];
 chips('cities',['全部城市',...cities],city,value=>{city=value;category='全部类型';updateControls();render()});
 const categories=[...new Set(places.filter(p=>p.region===region&&(city==='全部城市'||p.city===city)).map(p=>p.category))];
 get('category').replaceChildren(...['全部类型',...categories].map(c=>{const option=node('option',c);option.value=c;option.selected=c===category;return option}))
}
function card(p,index){
 const a=node('article',null,'place');
 if(p.name==='御宝轩（益丰·外滩源店）')a.append(imageFigure(photos['上海']));
 if(p.name==='Matcha Wang（HAI550店）')a.append(imageFigure({file:'shanghai-matcha',caption:'伯贤 · Matcha Wang同款饮品',credit:'用户提供'}));
 if(p.name==='澳门大赛车博物馆')a.append(imageFigure(photos['澳门']));
 if(p.name==='白象居')a.append(imageFigure(photos['重庆']));
 if(p.name==='La Bien Aparecida')a.append(imageFigure({file:'restaurant',caption:'La Bien Aparecida · 店内实景',source:'https://madridalacarta.com/novedades/llega-madrid-el-restaurante-la-bien-aparecida/8709/attachment/la_bien_aparecida_madrid02/',credit:'Madrid a la Carta'}));
 const body=node('div',null,'place-body');body.append(node('small',p.city+(p.city==='马德里'?' · 路线第 '+(index+1)+' 站':'')),node('h4',p.name),node('p',p.address,'address'),node('p',p.note,'note'));
 const query=p.city+' '+p.name+' '+p.address,actions=node('div',null,'actions');
 const map=p.region==='国内打卡'?'https://uri.amap.com/search?keyword='+encodeURIComponent(query):p.region==='韩国打卡'?'https://map.naver.com/p/search/'+encodeURIComponent(query):'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
 actions.append(link(p.region==='韩国打卡'?'Naver 地图':p.region==='国内打卡'?'高德地图':'Google 地图',map));
 const copy=node('button','复制地址');copy.onclick=async()=>{try{await navigator.clipboard.writeText(p.city+' '+p.name+' '+p.address);copy.textContent='已复制';setTimeout(()=>copy.textContent='复制地址',1800)}catch{copy.textContent='请选中卡片地址复制'}};actions.append(copy);body.append(actions);a.append(body);return a
}
function render(){
 const query=get('query').value.trim().toLocaleLowerCase(),result=places.filter(p=>p.region===region&&(city==='全部城市'||p.city===city)&&(category==='全部类型'||p.category===category)&&Object.values(p).join(' ').toLocaleLowerCase().includes(query));
 get('result-heading').textContent=city==='全部城市'?region:city;
 get('count').textContent=result.length+' 个地点';
 get('city-cover').replaceChildren();
 if(city!=='全部城市')get('city-cover').append(imageFigure(photos[city]));
 const output=get('results');output.replaceChildren();
 if(!result.length){output.append(node('p','暂未找到匹配地点，试试其他关键词或筛选。','empty'));return}
 if(region==='海外打卡')output.append(node('p','马德里 Vlog City Walk 原版顺序：1 → 2 → 3 → 4 → 5 → 6。第 6 站与第 4 站为同一地点的夜景。','route-note'));
 const groups=[...new Set(result.map(p=>p.city+'｜'+p.category))];
 for(const group of groups){const section=node('section',null,'place-group');section.append(node('h3',group.replace('｜',' · ')));const grid=node('div',null,'grid');result.filter(p=>p.city+'｜'+p.category===group).forEach(p=>grid.append(card(p,places.filter(item=>item.city===p.city).indexOf(p))));section.append(grid);output.append(section)}
}
get('category').onchange=e=>{category=e.target.value;render()};
get('query').oninput=render;
updateControls();render();
