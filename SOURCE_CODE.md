# Baekhyun's World · 全部文本源码

图片与字体请使用同一压缩包内的文件，保持相对路径。

## checkin.html

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>打卡同款 ❤️ · Baekhyun’s World</title><meta name="theme-color" content="#edf4fb"><link rel="stylesheet" href="checkin.css"><body><header><a href="./#cover">✧ BAEKHYUN’S WORLD</a><a href="chinese.html">中文向专区</a></header><main><section class="hero"><div><span class="eyebrow">CHERRY’S TRAVEL NOTES</span><h1>跟着伯贤<br>走进同一片风景<span class="heart">♥</span></h1><p>从澳门的小巷，到首尔的咖啡店，再走一遍马德里。<br>把想去的地方，慢慢收进下一次旅行。</p><div class="intro">打卡同款 · 75 个地点 · 7 座城市</div></div><figure><img src="places/macau.webp" alt="澳门大赛车博物馆外观" width="1200" height="800"><figcaption>澳门 · 大赛车博物馆 <a href="https://mgpm.macaotourism.gov.mo/en/about/brief-introduction" target="_blank" rel="noopener">图源 / 澳门旅游局</a></figcaption></figure></section>
<nav id="regions" aria-label="打卡地区"></nav><section class="tools" aria-label="筛选地点"><div id="cities" class="chips"></div><div class="search-row"><label class="search"><span>搜索地点</span><input id="query" type="search" placeholder="店名、地址或同款美食"></label><label>店铺类型<select id="category"><option>全部类型</option></select></label></div></section><section id="city-cover" class="city-cover"></section><div class="result-top"><h2 id="result-heading">国内打卡</h2><p id="count" role="status"></p></div><p class="notes">地点与同款记录依据粉丝清单整理。城市配图用于认识目的地，实景点位照片会在图片下标明名称与图源。</p><div id="results"></div><noscript>请开启 JavaScript 使用城市筛选和地点清单。</noscript><footer><p>店铺营业时间常有变动，出行前建议提前在地图APP复核，打卡时请勿打扰店家与其他客人。</p><p>本板块为非盈利个人归档站，仅作为个人UI设计作品集使用；素材版权归属原公司与艺人，图源标注，禁止商用。</p><a href="./#cover">返回伯贤的世界</a></footer></main><script src="places-data.js"></script><script src="checkin.js"></script><script src="spark.js"></script></body></html>

```

## chinese.html

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>中文向专区 · 双向奔赴的专属篇章</title><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="chinese.css"><link rel="stylesheet" href="extras.css"><body><header><a class="brand" href="./#cover"><b>✧</b> BAEKHYUN<span>’S WORLD</span></a><a href="checkin.html">打卡同款 <span style="color:#d4506b">♥</span></a></header>
<main><div class="zh-hero"><div><small>BAEKHYUN’S WORLD</small><h1>中文向专区 <span>·</span><br>双向奔赴的专属篇章</h1><p>只为中国爱丽留存，独属于我们的温柔记录</p><p class="cherry-note">伯贤给中国粉丝的昵称：Cherry 🍒</p></div><img src="plush/title-duo.webp" alt=""></div>
<nav aria-label="中文向专区目录"><a href="#songs">中文歌合集</a><a href="#memories">双向奔赴</a><a href="#quotes">中文语录</a><a href="#travel">中国行程 &amp; 抢票指南</a><a href="#start">中文入坑指南</a><a href="#words">追星名词科普</a></nav>
<div class="zh-pages"><section id="songs"><h2>中文歌合集<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2><p class="lead">每一首中文歌，都是他特意为中国爱丽准备的礼物。</p><small>正式舞台 5 首 ｜ 后台清唱 1 首 ｜ 翻唱与即兴 5 首+</small>
<h3>A. 正式舞台</h3><table><thead><tr><th>曲目</th><th>原唱</th><th>场次与现场记忆</th></tr></thead><tbody>
<tr><th><a href="https://www.bilibili.com/video/BV1SShBzHEhG/" target="_blank" rel="noopener">《特别的人》 · B站观看</a></th><td>方大同</td><td><b>澳门场</b>把方大同的温柔，唱成给爱丽的告白。</td></tr>
<tr><th><a href="https://www.bilibili.com/video/BV1Wpn9zfEeG/" target="_blank" rel="noopener">《孤雏》 · B站观看</a><small>粤语</small></th><td>AGA</td><td><b>香港场</b>粤语限定，为香港的她们专门准备。</td></tr>
<tr><th><a href="https://www.bilibili.com/video/BV1Pn98BfERU/" target="_blank" rel="noopener">《我是如此相信》 · B站观看</a></th><td>周杰伦</td><td><b>WIEA 盛典</b>在澳门的舞台上，用熟悉的中文旋律回应台下。</td></tr>
<tr><th><button class="song-open" data-song="交换余生" data-video="BV1Npa26dEUx" aria-haspopup="dialog">《交换余生》 · 官方舞台 ▷</button></th><td>林俊杰</td><td><b>台北音乐节</b>与林俊杰同台合唱，两种声线在副歌相遇。</td></tr>
<tr><th><a href="https://www.bilibili.com/video/BV1W11XzHEnv/" target="_blank" rel="noopener">《女孩》 · B站观看</a></th><td>韦礼安</td><td><b>澳门见面会</b>轻轻一首，送给在场的每一个人。</td></tr></tbody></table>
<div class="cols"><article><h3>B. 后台与互动清唱</h3><h4>《想你的夜》｜关喆</h4><p>散场后，灯光暗下来，他在后台对着粉丝小声唱了几句，最后还说了拜拜；另有与粉丝合唱的版本。</p></article><article><h3>C. 翻唱与即兴</h3><h4>《看着我的眼睛说》｜张远</h4><p>除了翻唱，也有和张远合唱、发在抖音的版本。直播和后台还哼唱过《Kiss Goodbye》《好想你》《甜蜜蜜》《告白气球》《我姓石》。</p></article></div>
<details><summary>D. 分类说明</summary><p>专门为来华演出准备的中文、粤语舞台归入 A 区；后台及粉丝互动清唱归入 B 区；翻唱与即兴哼唱归入 C 区。EXO 团专中文版（如《十二月的奇迹》中文版）归入「回归专辑」类别。</p></details></section>
<section id="memories"><h2>双向奔赴<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2><p class="lead">他从来不是单向发光的星星，一直都在用心回应每一份远道而来的喜欢。</p>
<ol class="timeline"><li><small>2025.08 · 澳门</small><h3>《特别的人》</h3><p>从练习中文发音，到在澳门唱出第一句，给爱丽准备的礼物有了声音。</p></li><li><small>2025.09 · 香港</small><h3>用粤语唱《孤雏》</h3><p>换一座城市，也换一种语言。台上的人认真唱，台下的人一下子就听懂了。</p></li><li><small>2026.04 · 澳门</small><h3>把感谢说给台下听</h3><p>WIEA 盛典上，他唱了《我是如此相信》，也用中文感谢跨越山海而来的爱丽。</p></li><li><small>2026.09 · 台北</small><h3>两个人的《交换余生》</h3><p>他主动提议合作，在林俊杰的舞台上把这首歌唱成了二重唱。</p></li><li><small>2026.11 · 澳门</small><h3>见面会上的《女孩》</h3><p>从巡演到再见面，一首新准备的歌，又多了一段只属于现场的记忆。</p></li></ol>
<h3>粉丝记下的细节</h3><p>交通卡、暖宝宝、纸花雨，是大家记得的逆应援。看台边角也有人被看见；签售的倒计时响了，他仍耐心听完那句话。散场时叮嘱路上注意安全，分别后又在中文平台分享近况。那句「我想成为爱丽的盾牌」，也被大家留了下来。</p></section>
<section id="quotes"><h2>中文语录<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2><p class="lead">那些亲口说给中国爱丽听的话，值得好好收藏。</p><p>收录中文采访、来华舞台感言、直播原话和签售对话。手机可长按图片保存。</p><button class="quote-button" id="draw-quote">抽一张中文语录</button><dialog class="quote-pop" aria-label="抽到的中文语录"><form method="dialog"><button>关闭</button></form><img id="picked" alt=""><div><button id="again">再抽一张</button> <button id="copy-quote">复制语录</button> <a id="download-quote" download>保存图片</a></div><p role="status" id="copy-status"></p></dialog><div class="cols"><figure><img src="shield.png" alt="我想成为爱丽的盾牌。粉丝供稿，场次待考。"><figcaption><a href="shield.png" download>保存「盾牌」语录卡</a></figcaption></figure><figure><img src="mountains.png" alt="山海有隔，爱却可抵。2026 澳门 WIEA 微博国际娱乐盛典。"><figcaption><a href="mountains.png" download>保存「山海」语录卡</a> · <a href="https://money.udn.com/money/story/123828/9474546">现场出处</a></figcaption></figure></div></section>
<section id="travel"><h2>中国行程 &amp; 抢票指南<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2><p class="lead">整理好行程与攻略，帮你少走弯路，顺利赴约。</p><h3>行程日历</h3><p>下一场官宣可查看 <a href="https://weibo.com/u/7918730710">官方中文微博</a> 或 <a href="https://weverse.io/baekhyun/notice?hl=zh-cn">Weverse 公告</a>。</p>
<table><thead><tr><th>当地日期</th><th>城市</th><th>活动与场馆</th></tr></thead><tbody>
<tr><td>2024.06.29</td><td>澳门</td><td><a href="https://www.klook.com/zh-CN/event-detail/101024697-2024-baekhyun-macau/">Lonsdaleite · 银河综艺馆</a></td></tr>
<tr><td>2025.08.30–31</td><td>澳门</td><td><a href="https://weverse.io/baekhyun/notice/26863">Reverie · 银河综艺馆</a></td></tr><tr><td>2025.09.20–21</td><td>台北站</td><td>Reverie · 国立体育大学综合体育馆（桃园）</td></tr><tr><td>2025.09.27–28</td><td>香港</td><td>Reverie · 亚洲国际博览馆 Arena</td></tr>
<tr><td>2026.04.25–26</td><td>澳门</td><td><a href="https://m.thepaper.cn/newsDetail_forward_33077895">WIEA 盛典活动期 · 银河综艺馆</a></td></tr><tr><td>2026.09.27</td><td>台北</td><td><a href="https://www.krazytaipei.com/">KRAZY 音乐节 · 大佳河滨公园</a></td></tr><tr><td>2026.10.02</td><td>上海</td><td><a href="https://www.sina.cn/news/detail/5343023769587264.html">粉丝见面会公告 · 非公开场地</a></td></tr><tr><td>2026.11.28–29</td><td>澳门</td><td><a href="https://studiocity-macau.com/sc/events/2026-baekhyun-land-in-macau">BAEKHYUN LAND · 新濠影汇综艺馆</a></td></tr></tbody></table>
<h3>购票、出行与官方入口</h3><details open><summary>开票之前，先看场次和时区</summary><p>从主办方公告打开指定渠道。内地场若指定大麦、猫眼或其他票务平台，核对艺人、日期和场馆再预约开售提醒。港澳台场次以当地场馆或主办方入口为准。香港、澳门、台北与北京时间相同；韩国时间 20:00 对应北京时间 19:00。</p></details>
<details><summary>YES24 购票流程与 PayPal</summary><p>使用 YES24 的场次，先登录全球票务账号，核对姓名及该场预售登记要求。开售后依次选日期、场次、座位或票数，确认取票方式并付款。结账页出现 PayPal 时才可选用；先核对币种、金额和付款账户。完成后回到 My Ticket 查看订单号、取票证件与退改期限。</p><a href="https://ticket.yes24.com/Pages/English/Guidance/Guide.aspx">YES24 官方购票图解</a></details>
<details><summary>证件、机票与场馆交通</summary><p>按自己的证件、出发地和目的地核对签证、签注或入境许可。订机票前确认演出日、取票时间和退改条件。查路线时输入场馆全名；例如「台北站」的国立体育大学综合体育馆实际位于桃园。出发前一晚再查散场后的末班车。</p><a href="https://www.nia.gov.cn/">国家移民管理局</a> · <a href="https://www.asiaworld-expo.com/">香港亚洲国际博览馆</a> · <a href="https://www.studiocity-macau.com/">澳门新濠影汇</a></details>
<details><summary>官方中文账号与会员入会</summary><p><a href="https://weibo.com/u/7918730710">官方微博</a> · <a href="https://weibo.com/u/6033930155">个人微博</a> · <a href="https://space.bilibili.com/3546673819158809">官方 B 站</a> · <a href="https://weverse.io/baekhyun/notice?hl=zh-cn">Weverse 中文入口</a></p><p>从 BAEKHYUN 社群进入 Shop，查看当期会员招募时间、适用地区和权益。购买后，参加预售时还要完成当场公告要求的登记或认证。</p></details></section>
<section id="start"><h2>中文入坑指南<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2><p class="lead">如果你刚刚认识他，从这里慢慢开始。</p><div class="cols"><article><h3>从三首现场听起</h3><p>先听澳门《特别的人》，留意轻声收住的句尾；再听香港《孤雏》，感受粤语咬字；最后看台北《交换余生》，听两个人怎样接住彼此的声音。</p><a href="#songs">查看曲目与原唱</a></article><article><h3>第一张专辑选《City Lights》</h3><p>从《UN Village》的夜色和低音进入伯贤的 R&amp;B 世界，再听《Bambi》。想沿着来华活动补档，可以按年份翻看中文舞台时间线。</p><a href="./#eras">进入回归唱片架</a> · <a href="#memories">查看中文时间线</a></article></div><h3>喜欢，也尊重边界</h3><p>转发行程前先核对艺人或主办方原文，分清官宣与粉丝猜测。只参加公开活动，拒绝购买航班、酒店、住址等私人信息。按自己的时间和预算决定是否买票、买专辑。</p></section>
<section id="words"><h2>追星名词科普<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2><p class="lead">看懂爱丽圈常用词，快速融入。</p><dl><dt>爱丽</dt><dd>EXO-L 的亲昵称呼，指 EXO 的粉丝。</dd><dt>Cherry 🍒</dt><dd>伯贤对中国粉丝的亲昵称呼。</dd><dt>应援</dt><dd>粉丝用应援棒、口号或活动表达支持。艺人给粉丝准备礼物，常叫「逆应援」。</dd><dt>打歌</dt><dd>为宣传新作品，在音乐节目上表演歌曲。</dd><dt>回归</dt><dd>艺人带着新歌或新专辑开启一轮活动。</dd><dt>生咖</dt><dd>生日主题咖啡活动。粉丝布置场地、相聚庆生，艺人通常不会到场。</dd><dt>签售</dt><dd>按活动规则取得资格后，与艺人短暂交流并获得签名的活动，有线下和线上形式。</dd></dl></section>
<a class="egg-link" href="dress.html">✧ 换装彩蛋 · 为特来骑和咕噜酱搭配赴约造型</a><footer><p>图源：标题插画为本站依据特来骑、咕噜酱实物图绘制的数字插画；语录卡由本站排版。现场资料见各场次链接，未注明具体场次的回忆采用粉丝供稿。</p><p>本专区为非盈利个人归档站，仅作为个人 UI 设计作品集使用；所有素材与舞台内容版权归属原公司及艺人，图源均已标注，禁止商用。</p><a href="./#tips">返回新粉 Tips</a></footer></div></main><script src="section-nav.js"></script><script src="spark.js"></script><script src="quotes.js"></script><dialog id="song-room" aria-labelledby="song-title"><form method="dialog"><button aria-label="关闭播放器">关闭</button></form><h2 id="song-title"></h2><p>边伯贤 × 林俊杰 · 发布于伯贤官方艺人频道</p><p><a class="domestic-stage" href="https://www.bilibili.com/video/BV1Npa26dEUx/" target="_blank" rel="noopener">B站官方账号观看《交换余生》</a></p><p><small>发布账号：INB100_BAEKHYUN。点击直达《交换余生》合唱视频。</small></p><div id="media-slot"></div><a id="song-external" target="_blank" rel="noopener"></a><details><summary>本地舞台与中文字幕</summary><p>选择同一版本的音视频与中文 LRC，歌词将按播放进度逐行高亮。文件只在本机读取。</p><label>音视频 <input id="recording" type="file" accept="audio/*,video/*"></label><label>中文歌词 <input id="captions" type="file" accept=".lrc,text/plain"></label><small id="caption-status" role="status"></small><div id="lines" aria-label="同步中文歌词"></div></details></dialog><script src="song-room.js"></script></body></html>

```

## dress.html

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>赴约换装间 · Baekhyun’s World</title><link rel="stylesheet" href="extras.css"><body class="wardrobe"><header><a href="./#cover">✧ BAEKHYUN’S WORLD</a><a href="chinese.html">中文向专区</a></header><main><h1>赴约换装间</h1><p>给特来骑和咕噜酱搭一套演唱会造型。</p><div class="studio"><canvas id="look" width="1000" height="830" aria-label="两只玩偶的搭配预览"></canvas><aside><h2>为谁换装</h2><div id="who" class="chips"></div><h2>配饰衣橱</h2><div id="categories" class="chips"></div><div id="items" class="swatches"></div><div class="actions"><button id="reset">重置搭配</button><button id="save">保存截图</button></div><small id="feedback" role="status"></small></aside></div></main><script src="dress.js"></script><script src="spark.js"></script></body></html>

```

## index.html

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#eee4fb"><title>Baekhyun’s World · 边伯贤音乐档案</title><link rel="stylesheet" href="style.css"><link rel="stylesheet" href="extras.css"><body>
<header><a href="#welcome" class="brand" aria-label="返回欢迎页"><b>✧</b> BAEKHYUN<span>’S WORLD</span></a><span class="topnote">변백현 &nbsp; / &nbsp; 边伯贤</span></header>
<main id="welcome"><div class="orbit o1"></div><div class="orbit o2"></div><i class="spark s1">✧</i><i class="spark s2">✧</i><div class="welcome-inner"><div class="intro"><div class="eyebrow"><span></span> THE REVERIE ARCHIVE</div><h1><small>Welcome to</small>Baekhyun’s<br><em>World<span>✧</span><img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></em></h1><p>走进边伯贤的音乐世界</p><button class="enter">进入世界 <span>ENTER</span></button></div>
<div class="art"><div class="disc"></div><figure><div class="tape"></div><img src="stage.jpg" alt="蓝色舞台灯光下，边伯贤举起应援棒"><figcaption>Baekhyun <span>✧</span> <small>ON STAGE</small></figcaption></figure><div class="sticker">✦</div><div class="glint">✧</div></div></div><footer class="welcome-foot"><span>BAEKHYUN FAN ARCHIVE</span><b>✦</b><span>INSPIRED BY ESSENCE OF REVERIE</span></footer></main>
<main id="archive" hidden><nav><a href="#cover">封面</a><a href="#profile">个人档案</a><a href="#eras">回归专辑</a><a href="#stages">舞台放映室</a><a href="#social">社交账号</a><a href="#tips">新粉 Tips</a><a href="chinese.html">中文向专区</a><a href="checkin.html">打卡同款 <span style="color:#d4506b">♥</span></a><a href="#tours">巡演档案</a><a href="dress.html">换装彩蛋</a></nav>
<section id="cover"><div><small>边伯贤 &nbsp; / &nbsp; 변백현</small><h2>Baekhyun</h2><p>从 EXO 的舞台，到属于自己的 R&B 世界。</p></div><a class="scroll-cue" href="#profile" aria-label="向下浏览个人档案"><span aria-hidden="true">↓</span></a></section>
<div class="pages"><section id="profile"><div class="heading"><span>ARTIST PROFILE</span><h2>关于伯贤<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2></div><div class="facts" id="facts"></div></section>
<section id="eras"><div class="heading"><span>DISCOGRAPHY</span><h2>回归唱片架<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2></div><div id="tabs" aria-label="选择专辑"></div><article class="album"><img class="sleeve" id="album-cover" alt=""><div class="albuminfo" aria-live="polite"><small id="date"></small><h3 id="name"></h3><p id="desc"></p><b id="song"></b><br><a class="textlink" href="#stages">观看本辑影像</a></div></article></section>
<section id="stages"><div class="heading"><span>STAGE SCREENING</span><h2>舞台放映室<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2></div><div class="screen"><div id="player"></div><div class="playinfo"><small id="perfType"></small><h3 id="perfTitle"></h3><p id="perfDesc"></p><a id="external" class="textlink" target="_blank" rel="noopener">在 YouTube 打开</a><br><a id="bilibili-stage" class="textlink" target="_blank" rel="noopener" hidden></a></div></div><div id="playlist"></div></section>
<section id="social"><div class="heading"><span>SOCIAL DIRECTORY</span><h2>找到伯贤<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2></div><div class="social" id="accounts"></div></section><section id="tips"><div class="heading"><span>FAN GUIDE</span><h2>新粉 Tips<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2></div>
<div class="guide"><article><h3>刚入坑，先关注谁？</h3><dl>
<dt><a href="https://www.weibo.com/baixianbar">＠边伯贤FearlessBaek</a></dt><dd>国内大型粉丝站。想找专辑和周边代购、补最新物料，或参加生日和演唱会应援，可以先看置顶微博。</dd>
<dt><a href="https://weibo.com/u/2728296497">＠SeashellBaek边伯贤</a></dt><dd>资源博。错过舞台、采访或活动照片，可以按日期和活动名找物料。</dd>
<dt><a href="https://weibo.com/u/7648693727">＠Kyoong_薄荷百宝箱</a></dt><dd>个人数据博。想了解回归期间的音源、销量和榜单表现，可以从这里看起。</dd></dl></article>
<article><h3>哪里能收到伯贤的消息？</h3><p>在 fromm 里搜索 BAEKHYUN，订阅他的艺人消息后，就可以接收更新、在聊天界面发送回复。</p><a href="https://store.frommyarti.com/zh/arti/baekhyun">伯贤的 fromm 主页</a>
<h3>想参加预售，会员怎么用？</h3><p>先看 Weverse 上伯贤个人演唱会或见面会的当场公告。开放会员预售时，用符合资格的个人会员按时登记，再到指定票务平台购票。会员礼（Membership Kit）开放时可另购。</p><a href="https://weverse.io/baekhyun/notice">查看伯贤的 Weverse 公告</a></article></div>
<h3 class="collect-title">伯贤的周边收藏</h3><div class="collect"><article><small>TEOLAEGI</small><h4>特来骑</h4><img class="plush-photo" src="plush/teolaegi.jpg" width="700" height="700" loading="lazy" alt="浅棕色的特来骑背着红色草莓小包"><p>伯贤亲手画的小家伙，灵感来自自己的表情和爱犬梦龙。他想做一个能陪在粉丝身边、守护大家的玩偶。不同尺寸也有各自的任务，小款的心愿是「别把我弄丢」。</p><a href="https://www.bilibili.com/video/BV1Ms4y1g7hd/">看伯贤画出第一版特来骑</a></article>
<article><small>KKURU JAM</small><h4>咕噜酱</h4><img class="plush-photo" src="plush/kkuru-jam.jpg" width="1200" height="1200" loading="lazy" alt="闭着眼睛的紫粉色咕噜酱挂件，旁边是专辑特别版包装"><p>跟着 Solo 5《Essence of Reverie》登场的粉色毛绒挂件。找它时认准专辑特别版上的「Kkuru Jam Ver.」；盒内还有角色身份卡和睡眠指南，把专辑的梦境主题带到了日常。</p><a href="kkuru-details.html">查看特别版配置</a></article>
<article><small>PRINT COLLECTION</small><h4>专辑、台历与杂志</h4><p>喜欢某次回归的造型，可以从那张实体专辑的写真开始。想在桌边每天见到伯贤，可以看年度台历；想读他聊音乐和近况，则可以按刊名、期数找封面杂志和专访。</p><a href="#eras">逛逛回归唱片架</a></article></div></section>
<section id="tours"><div class="heading"><span>ON TOUR</span><h2>个人巡演档案<img class="title-duo" src="plush/title-duo.webp" alt="" width="384" height="256"></h2></div>
<article class="tour"><div><small>2024 · 亚洲巡演</small><h3>Lonsdaleite</h3><p>名字取自六方金刚石。伯贤以《Diamond》开场，把光与钻石的意象带进出道后首次个人线下巡演。</p></div><div><h4>到访国家和地区</h4><p>韩国、日本、新加坡、越南、菲律宾、印度尼西亚、泰国，以及台北、香港、澳门站。</p><details><summary>查看巡演城市</summary><p>首尔、东京、新加坡、胡志明市、马尼拉、千叶、福冈、台北、神户、仙台、雅加达、香港、曼谷、澳门。安可场回到首尔。</p></details></div></article>
<article class="tour"><div><small>2025–2026 · 首次世界巡演</small><h3>Reverie</h3><p>Reverie 意为「遐想」。这轮巡演承接 Solo 5 的梦境主题，从首尔启程，让《Elevator》和《UN Village》等不同时期的作品在同一场演出相遇。</p></div><div><h4>到访国家和地区</h4><dl><dt>亚洲</dt><dd>韩国、日本、印度尼西亚、马来西亚、泰国、越南、菲律宾、新加坡，以及澳门、台北、香港站。</dd><dt>美洲</dt><dd>巴西、智利、墨西哥、美国</dd><dt>欧洲</dt><dd>德国、法国、荷兰、意大利、英国</dd><dt>大洋洲</dt><dd>澳大利亚</dd></dl><details><summary>查看巡演城市</summary><p>亚洲：首尔、雅加达、吉隆坡、澳门、曼谷、东京、台北、香港、河内、神户、马尼拉、名古屋、新加坡。</p><p>美洲：圣保罗、圣地亚哥、墨西哥城、纽瓦克、罗斯蒙特、舒格兰、西雅图、奥克兰、洛杉矶、拉斯维加斯。</p><p>欧洲：柏林、巴黎、阿姆斯特丹、米兰、伦敦。大洋洲：墨尔本、悉尼。</p><a href="https://weverse.io/baekhyun/notice/26863">查看 INB100 首轮行程公告</a></details></div></article></section><footer>Baekhyun’s World &nbsp;✧&nbsp; 粉丝音乐档案　<a href="#welcome">重看欢迎页</a></footer></div></main><script src="app.js"></script><script src="section-nav.js"></script><script src="spark.js"></script></body></html>

```

## kkuru-details.html

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>咕噜酱特别版配置</title><link rel="stylesheet" href="extras.css"><body class="wardrobe"><header><a href="./#tips">返回新粉 Tips</a></header><main><h1>咕噜酱 · 特别版配置</h1><p>《Essence of Reverie》Special Edition · Kkuru Jam Ver.</p><div class="studio"><img src="plush/kkuru-jam.jpg" alt="咕噜酱挂件与特别版包装" style="width:100%;border-radius:12px"><article><h2>盒内包含</h2><ul><li>外包装盒</li><li>咕噜酱角色挂件</li><li>贴纸包</li><li>角色身份卡</li><li>随机小卡</li><li>睡眠指南</li><li>NFC CD</li></ul><p>配置来源为特别版商品说明。销售渠道特典以各店铺说明为准。</p><a href="https://global.yes24.com/Goods/145962437">YES24 商品资料</a> · <a href="https://poptheshop.sg/products/baekhyun-essence-of-reverie-special-edition-kkuru-jam-ver">配置资料来源</a></article></div></main></body></html>

```

## checkin.css

```css
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;color:#243e56;background:#f5f8fc;font:16px/1.65 system-ui,"Microsoft YaHei",sans-serif}a{color:inherit;text-underline-offset:4px}button,input,select{font:inherit}button,a,input,select{touch-action:manipulation}button{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #6d94bf;outline-offset:3px}header{display:flex;justify-content:space-between;padding:18px 5vw;border-bottom:1px solid #cfdae6;background:#fbfcff}header a{text-decoration:none}header a:first-child{font-weight:750;letter-spacing:.04em}main{width:min(1180px,90%);margin:auto}.hero{display:grid;grid-template-columns:1.05fr 1fr;gap:6%;align-items:center;padding:62px 0 44px}.eyebrow{font:12px monospace;letter-spacing:.16em;color:#697f95}h1{font:500 clamp(34px,4.2vw,60px)/1.3 Georgia,serif;letter-spacing:-.02em;margin:17px 0}.heart{display:inline-block;font-size:.6em;color:#d4506b;margin-left:10px;vertical-align:middle}.hero p{color:#6a7a8b}.intro{font-size:14px;color:#49647e;margin-top:22px}figure{margin:0}.hero figure{transform:rotate(2deg);padding:10px;background:white;box-shadow:0 8px 30px #1d406014}.hero img{display:block;width:100%;height:280px;object-fit:cover}figcaption{display:flex;justify-content:space-between;flex-wrap:wrap;font-size:12px;color:#647a8d;padding-top:7px}nav{display:flex;gap:8px;padding:14px 0;position:sticky;top:0;background:#f5f8fcf5;z-index:3;border-bottom:1px solid #cfdce9}nav button{padding:10px 28px;border:0;background:transparent;border-radius:24px;color:#486780}nav button[aria-pressed=true]{background:#d5e9fc;color:#1c4b72;font-weight:650}.tools{padding:20px 0}.chips{display:flex;flex-wrap:wrap;gap:8px}.chips button{background:white;border:1px solid #cbd7e4;border-radius:20px;padding:6px 20px;color:inherit}.chips button[aria-pressed=true]{background:#284f70;color:white;border-color:#284f70}.search-row{display:flex;align-items:end;gap:20px;margin-top:18px}.search-row label{display:grid;gap:5px;font-size:13px;color:#657a8f}.search{flex:1}.search-row input,.search-row select{width:100%;padding:10px 13px;border:1px solid #c5d3e1;background:white;border-radius:7px;color:#27465f;font-size:16px}.search-row select{max-width:100%}.city-cover{margin:2px 0 28px}.city-cover figure{position:relative}.city-cover img{width:100%;height:210px;object-fit:cover;display:block;border-radius:10px}.city-cover figcaption{position:relative}.result-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px}.result-top h2{font:500 32px Georgia,serif;margin:0}.result-top p,.notes{font-size:14px;color:#64798e}.notes{margin:5px 0 24px}.place-group{padding:16px 0 32px}.place-group h3{font-size:19px;font-weight:550;border-bottom:1px solid #cbd8e4;padding-bottom:12px;margin:0 0 17px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.place{background:white;border:1px solid #d6e0eb;border-radius:10px;overflow:hidden;display:flex;flex-direction:column}.place-body{padding:20px;display:flex;flex-direction:column;flex:1}.place small{font-size:12px;color:#6d8294}.place h4{font:600 19px/1.45 system-ui,sans-serif;margin:7px 0 12px;overflow-wrap:anywhere}.address{font-size:14px;color:#697b8d;margin:0 0 10px;overflow-wrap:anywhere}.note{margin:0 0 18px;line-height:1.7}.actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:auto;padding-top:12px;border-top:1px solid #e6edf3}.actions a,.actions button{font-size:13px;color:#365f80}.actions button{border:0;padding:0;background:none;text-decoration:underline;text-underline-offset:4px}.place figure img{width:100%;height:185px;object-fit:cover;display:block}.place figure figcaption{padding:6px 12px;background:#f4f8fc;font-size:12px}.route-note{padding:12px 16px;background:#e5eff9;border-radius:7px;margin-bottom:20px}.empty{padding:44px;text-align:center;color:#678098}footer{border-top:1px solid #c6d5e3;font-size:13px;color:#6a7f93;padding:24px 0 40px;margin-top:20px}footer p{margin:8px 0}@media(max-width:850px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero{gap:25px}.hero img{height:240px}}@media(max-width:600px){header{font-size:12px;gap:12px}.hero{grid-template-columns:1fr;padding:32px 0;gap:18px}h1{font-size:35px}.hero figure{transform:none}.hero img{height:200px}nav{justify-content:space-between;gap:3px}nav button{padding:9px 14px;font-size:15px}.search-row{align-items:stretch;flex-direction:column;gap:10px}.grid{grid-template-columns:1fr}.result-top h2{font-size:27px}.city-cover img{height:170px}.place figure img{height:220px}.place-body{padding:18px}.tools{padding:16px 0}.chips button{padding:5px 15px}}
.place:has(img[src*="shanghai-"]) figure img{height:280px;object-fit:contain;background:#eef3f9}
.city-cover img[src*="shanghai-"]{object-fit:contain;background:#e8f0f8}

```

## chinese.css

```css
body{background:#faf8fc}.zh-hero,.zh-pages{width:min(1100px,90%);margin:auto}.zh-hero{display:flex;align-items:center;justify-content:space-between;padding:clamp(34px,6vw,82px) 0;gap:16px}.zh-hero img{width:clamp(85px,19vw,216px);height:auto}.zh-hero h1{font:600 clamp(28px,4.4vw,62px)/1.22 Georgia,"Noto Serif CJK SC",serif;letter-spacing:.015em;color:#43334d;transform:none;animation:none;margin:12px 0}.zh-hero h1 span{color:#ab80af}.zh-hero p,.lead{color:#695775}.zh-hero small,.timeline small{letter-spacing:.1em;color:#735980}.zh-pages{max-width:970px}.zh-pages section{padding:46px 0;border-bottom:1px solid #ddd3e4;scroll-margin-top:52px}.zh-pages h2{font:600 clamp(26px,3.8vw,44px)/1.25 Georgia,serif;margin:0}.zh-pages h3{margin:26px 0 10px}.zh-pages p,.zh-pages dd{line-height:1.8}.zh-pages a,header>a:last-child{text-underline-offset:4px}.cols{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:20px 0}.cols article,.timeline li{background:#f0eaf5;padding:16px 20px;border-radius:8px}.cols h3,.timeline h3{margin:3px 0}.cols h4{margin-bottom:0}.zh-pages table{width:100%;border-collapse:collapse;margin:14px 0 22px}.zh-pages td,.zh-pages th{text-align:left;padding:12px 9px;border-bottom:1px solid #ded6e3;font-size:15px}.zh-pages thead{background:#eee8f3}.zh-pages td b,.zh-pages th small{display:block}.zh-pages th small{font-weight:400}.zh-pages details{border-top:1px solid #ded6e3;padding:12px 0}.zh-pages summary{cursor:pointer;font-weight:600}.timeline{border-left:2px solid #cfbddb;padding-left:20px;margin-left:5px;list-style:none}.timeline li{position:relative;margin:12px 0}.timeline li:before{content:"";width:9px;height:9px;background:#976fa7;border-radius:50%;position:absolute;left:-26px;top:24px}.timeline p{margin:4px 0}.zh-pages figure{margin:0}.zh-pages figure img{display:block;width:100%;height:auto}.zh-pages figcaption{font-size:14px;margin:8px 0}.zh-pages dl{display:grid;grid-template-columns:5em 1fr;gap:0}.zh-pages dt,.zh-pages dd{padding:12px 0;margin:0;border-top:1px solid #ded6e3}.zh-pages dt{font-weight:bold}.zh-pages footer{padding:25px 0 40px;font-size:14px}nav{overflow-x:auto}nav a{white-space:nowrap}@media(max-width:720px){.cols{grid-template-columns:1fr}.zh-pages td,.zh-pages th{font-size:14px;padding:9px 5px}.zh-pages section{padding:32px 0}.zh-hero img{width:20%}.zh-hero p{font-size:14px}.zh-pages table td:first-child{width:27%}header>a:last-child{font-size:13px}}
.zh-hero .cherry-note{font-size:.94rem;color:#764d66;margin-top:.75rem}
.song-open{font:inherit;color:#284d70;background:#eef5fe;border:1px solid #cbddef;border-radius:7px;padding:3px 6px;cursor:pointer}.song-open:hover,.song-open:focus-visible{background:#d7eafa}#song-room{width:min(650px,94vw);max-height:88svh;box-sizing:border-box;color:#263e55;background:#fafcff;border:1px solid #aac5dd;border-radius:16px;padding:22px}#song-room::backdrop{background:#14263ab5}#song-room form{float:right}#song-room h2{margin:4px 0 12px}#song-room button{padding:6px 13px;border:1px solid #abc4d9;border-radius:16px;background:white;color:inherit}#song-room .player-modes button[aria-pressed=true]{background:#244966;color:white}#song-room iframe,#song-room video{width:100%;aspect-ratio:16/9;background:#18283a;border:0;border-radius:8px}#song-room details{clear:both;padding:14px 0}#song-room label,#song-room small{display:block;margin:8px 0}#song-room input{max-width:100%}#lines:not(:empty){height:135px;overflow:auto;padding:48px 8px;box-sizing:border-box;background:white}#lines p{color:#697888;margin:5px 0}#lines p.active{color:#194e81;font-weight:700;background:#e2f0fc}#song-external{display:inline-block;margin:10px 0}#song-room summary{cursor:pointer}

```

## extras.css

```css
.wardrobe{margin:0;background:#edf4fa;color:#183853;font:16px/1.55 system-ui,sans-serif}.wardrobe *{box-sizing:border-box}.wardrobe header{display:flex;justify-content:space-between;padding:18px 5%;border-bottom:1px solid #bbcddd;background:#f6faff}.wardrobe header a{color:inherit;font-weight:650;text-decoration:none}.wardrobe main{width:min(1120px,90%);margin:40px auto}.wardrobe h1{font:600 clamp(34px,5vw,60px)/1.1 Georgia,serif;margin:0}.wardrobe main>p{color:#49687e}.studio{display:grid;grid-template-columns:minmax(0,1.28fr) minmax(0,1fr);align-items:center;gap:clamp(20px,4vw,54px);margin-top:26px}.studio canvas{display:block;width:100%;border:1px solid #adc2d6;border-radius:17px;box-shadow:0 12px 32px #28495915}.studio h2{font-size:18px;margin:20px 0 9px}.wardrobe button,.quote-button,.quote-pop button,.quote-pop a{font:inherit;cursor:pointer;border:1px solid #b5cadd;border-radius:20px;padding:8px 16px;background:white;color:#244560}.chips,.swatches,.actions{display:flex;flex-wrap:wrap;gap:7px}.chips button[aria-pressed=true],.swatches button[aria-pressed=true],#save,.quote-button{background:#244963;color:white}.swatches{margin:20px 0;min-height:70px;align-content:start}.swatches button{border-radius:8px}.actions{padding-top:16px;border-top:1px solid #b9cddd}#feedback{display:block;min-height:22px;margin-top:8px}.quote-pop{max-width:min(460px,85vw);border:1px solid #b6cfe3;border-radius:16px;color:#25445c;padding:20px}.quote-pop::backdrop{background:#16243d77}.quote-pop img{width:100%}.quote-pop form{display:flex;justify-content:flex-end}.quote-pop p{margin:8px 0}.quote-pop a{text-decoration:none;display:inline-block}.egg-link{display:inline-block;margin:18px 0;color:#244963}.spark-trail{position:fixed;z-index:20;pointer-events:none;color:#80c3ed;font:14px/1 Georgia;animation:star-fade .65s ease-out forwards}@keyframes star-fade{from{opacity:.65;transform:translate(-50%,-50%) scale(.8)}to{opacity:0;transform:translate(-50%,-14px) scale(.35)}}@media(max-width:720px){.studio{grid-template-columns:1fr}.wardrobe main{margin:26px auto}.studio aside h2:first-child{margin-top:0}}@media(prefers-reduced-motion:reduce){.spark-trail{display:none}}

```

## style.css

```css
@font-face{font-family:Hand;src:url(script.otf)}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f6f0fb;color:#382645;font-family:"DM Sans","PingFang SC","Microsoft YaHei",Arial,sans-serif}a{color:inherit}button{font:inherit;cursor:pointer;color:inherit}button:focus-visible,a:focus-visible{outline:3px solid #b14f99;outline-offset:4px}[hidden]{display:none!important}header,.welcome-foot{display:flex;align-items:center;justify-content:space-between;padding:0 5vw}header{height:70px;background:#f8f3f9;border-bottom:1px solid #d2c7d8}.brand{text-decoration:none;letter-spacing:.045em;font-size:16px;font-weight:800;display:flex;align-items:center}.brand b{font-size:32px;margin-right:10px}.brand span{font-weight:400}.topnote{font-size:13px;letter-spacing:.12em}#welcome{min-height:calc(100svh - 70px);position:relative;isolation:isolate;overflow:hidden;display:grid;align-items:center;background:radial-gradient(ellipse at 14% 86%,#ffedf4 0,transparent 42%),radial-gradient(ellipse at 87% 7%,#b8c6f1,transparent 54%),radial-gradient(ellipse at 64% 85%,#efaed5,transparent 55%),linear-gradient(130deg,#eee4f5,#d5c4ed 50%,#ffe0e7)}#welcome:after{content:"";position:absolute;inset:0;z-index:-1;background:url(grain.png);opacity:.12;pointer-events:none}.welcome-inner{width:min(1240px,88%);margin:auto;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:4%;padding:85px 0 110px}.eyebrow,.label,.heading span,.welcome-foot,.playinfo small,.albuminfo small{font:600 12px/1.5 monospace;letter-spacing:.14em}.eyebrow{display:flex;align-items:center;gap:12px}.eyebrow span{width:35px;height:1px;background:currentColor}h1{font:normal clamp(68px,8.6vw,148px)/.79 Hand,cursive;letter-spacing:-.025em;margin:40px 0 12px;transform:rotate(-5deg);color:#47304e;animation:pop .75s cubic-bezier(.2,.9,.3,1.15) both}h1 small{font-size:.55em;display:block;line-height:1.1;letter-spacing:0;margin:0 0 2px .14em}h1 em{font:inherit;display:inline-block;margin-left:.52em}h1 em span{vertical-align:top;font:normal .29em Georgia;color:#885d96} .intro p{padding:8px 0 18px;color:#645069;letter-spacing:.17em}.enter{border:1px solid #53405e;color:white;background:#493453;border-radius:40px;padding:14px 26px;box-shadow:0 5px 15px #6d397120;transition:.2s}.enter:hover{transform:translateY(-3px);background:#704874}.enter span{font:12px monospace;letter-spacing:.15em;border-left:1px solid #ac90af;padding-left:14px;margin-left:14px}.art{position:relative;width:93%;margin:auto;aspect-ratio:1.14;display:flex;align-items:center}.art figure{position:relative;margin:0;width:91%;background:#fcf9f6;padding:12px 12px 2px;transform:rotate(7deg);box-shadow:2px 12px 18px #664f7a35,0 1px 2px #57476244}.art img{display:block;width:100%;aspect-ratio:1.25;object-fit:cover}.art figcaption{display:flex;align-items:center;padding:8px 5px 2px;font:34px Hand,cursive;gap:10px;color:#534064}.art figcaption span{font:19px Georgia}.art figcaption small{margin-left:auto;font:10px monospace;letter-spacing:.18em}.tape{position:absolute;width:30%;height:28px;background:repeating-linear-gradient(90deg,#f7ecfb99 0 2px,#ece4f499 3px 5px);top:-13px;left:31%;transform:rotate(-13deg);border:1px solid #e6dbed66}.disc,.albumdisc{border-radius:50%;background:repeating-radial-gradient(circle,transparent 0px 2px,#7b618320 3px 4px),conic-gradient(from 20deg,#efe8ff,#b3d7e2,#fff1d3,#c895c4,#e5dfff,#a1ade1,#fff0fa,#efe8ff);mask:radial-gradient(circle,transparent 0 10%,#000 10.5%);box-shadow:inset 0 0 0 2px #d4c9df}.disc{position:absolute;width:76%;aspect-ratio:1;right:-12%;top:-3%}.sticker,.glint,.spark{position:absolute;pointer-events:none}.sticker{font:clamp(84px,10vw,145px)/1 Georgia;left:-12%;bottom:-1%;color:#c8aedf;-webkit-text-stroke:2px #fff8ff;filter:drop-shadow(0 3px 2px #724e8140);transform:rotate(12deg)}.glint{right:-8%;top:0;color:#fff;font:80px/1 Georgia}.spark{font:38px Georgia;color:#fff9;z-index:-1}.s1{left:44%;top:15%}.s2{left:14%;bottom:13%}.orbit{position:absolute;z-index:-1;pointer-events:none;width:145%;height:57%;border:1px solid #fff9;left:-22%;top:21%;border-radius:50%;transform:rotate(-19deg)}.o2{top:23%;transform:rotate(-17deg);border-color:#fff5}.welcome-foot{position:absolute;bottom:0;width:100%;height:53px;border-top:1px solid #8a719544;font-size:11px}.welcome-foot b{font-size:17px}.pages{max-width:1160px;margin:auto;padding:0 5%}nav{position:sticky;top:0;z-index:5;background:#faf6fbf5;display:flex;justify-content:center;gap:4vw;padding:16px 8px;border-bottom:1px solid #cbbfd2}nav a,.textlink{font-size:14px}nav a{text-decoration:none}section{scroll-margin-top:64px}#cover{height:76svh;min-height:390px;background:linear-gradient(0deg,#08112bd9,transparent 55%),url(stage.jpg) center 43%/cover;display:flex;align-items:end;color:white;padding:5vw}#cover h2{font:clamp(62px,11vw,168px)/.9 Hand;margin:14px 0}#cover p{margin-bottom:0}.pages section{padding:64px 0 12px}.heading h2{font:500 clamp(30px,4vw,54px)/1.2 Georgia,serif;margin:6px 0 26px}.facts,.social{display:grid;grid-template-columns:repeat(3,1fr);gap:0 28px}.facts div,.social div{border-top:1px solid #cfc1d5;padding:14px 0;display:grid;gap:6px}.facts small,.social small{color:#77647e}.facts b{font-weight:500}#tabs,#playlist{display:flex;gap:7px;flex-wrap:wrap}#tabs button,#playlist button{background:transparent;border:1px solid #bfaec9;padding:9px 15px;border-radius:24px;font-size:14px}button[aria-pressed=true]{background:#493453!important;color:white}.album,.screen{display:grid;grid-template-columns:40% 1fr;gap:5%;align-items:center;margin-top:20px}.sleeve{display:block;width:100%;aspect-ratio:1;object-fit:contain}.albumdisc{width:80%;aspect-ratio:1;position:absolute;top:4%;right:-15%}.sleeve strong{position:absolute;bottom:5%;left:5%;font:clamp(26px,4.5vw,72px)/.96 Hand;width:90%}.albuminfo h3,.playinfo h3{font:500 clamp(28px,4vw,54px)/1.03 Georgia;margin:12px 0}.albuminfo p,.playinfo p{line-height:1.8}.textlink{display:inline-block;margin:17px 0;text-underline-offset:4px}.screen{grid-template-columns:56% 1fr}.screen #player{aspect-ratio:16/9;background:#251a32;display:grid;place-items:center;position:relative;overflow:hidden}.screen iframe{border:0;width:100%;height:100%}.poster{width:100%;height:100%;border:0;color:white;display:grid;place-items:center;background:linear-gradient(#0002,#0007),var(--poster) center/cover,#3a2946}.poster span{display:grid;place-items:center;border:1px solid white;border-radius:50%;width:56px;height:56px;background:#261c3580}#playlist{margin-top:16px}.social div{overflow-wrap:anywhere}.social button{width:fit-content;background:none;border:0;text-decoration:underline;padding:0;text-align:left}.pages footer{margin:54px 0 0;padding:24px 0;border-top:1px solid #cbbbd1;font-size:13px}.pages footer a{float:right}@keyframes pop{from{opacity:0;transform:translateY(16px) scale(.91) rotate(-7deg)}}
@media(max-width:720px){header{height:56px}.brand{font-size:13px}.topnote{font-size:11px}#welcome{min-height:calc(100svh - 56px)}.welcome-inner{grid-template-columns:1fr;padding:32px 0 74px;gap:30px}.intro{text-align:center}.eyebrow{justify-content:center;font-size:10px}h1{font-size:76px;margin:18px 0 0}h1 small{font-size:.52em}h1 em{margin-left:.1em}.intro p{font-size:14px;margin:4px 0 14px;padding:0}.art{width:min(64%,320px);aspect-ratio:1.32}.art img{aspect-ratio:1.65}.art figcaption{font-size:24px}.art figure{padding:7px 7px 1px}.sticker{font-size:65px}.disc{width:69%}.welcome-foot{font-size:8px;padding:0 4%;height:39px;letter-spacing:.06em}.facts,.social{grid-template-columns:repeat(2,1fr)}.album,.screen{grid-template-columns:1fr;gap:14px}.sleeve{max-width:320px;width:100%}.pages section{padding-top:40px}nav{gap:3vw}nav a{font-size:13px}#cover{height:63svh}.welcome-foot b{font-size:12px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;scroll-behavior:auto!important;transition:none!important}}
.guide,.tour{display:grid;grid-template-columns:1fr 1fr;gap:5%}.guide article,.tour{padding:22px 0;border-top:1px solid #cabbd2}.pages h3.collect-title,.guide h3,.tour h4{margin:0 0 14px}.guide h3:not(:first-child){margin-top:26px}.guide p,.collect p,.tour p,.pages dd{line-height:1.75;margin:6px 0 15px}.pages dl{margin:0}.pages dt{font-weight:600}.guide a,.collect a,.tour a{text-underline-offset:4px}.collect{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.collect article{padding:20px;background:#eee5f2;border-radius:6px}.collect article:nth-child(2){background:#f3e5ed}.collect small,.tour small{font:600 12px monospace;letter-spacing:.1em}.collect h4{font-size:22px;margin:8px 0}.tour h3{font:italic 42px Georgia;margin:8px 0}.tour details{border-top:1px solid #cbbcd3;padding:12px 0}.tour summary{cursor:pointer}.tour details p{margin-top:12px}nav a{white-space:nowrap}@media(max-width:720px){nav{overflow-x:auto;justify-content:flex-start;padding-inline:14px}.guide,.collect,.tour{grid-template-columns:1fr;gap:12px}.guide article{padding:14px 0}.collect article{padding:18px}}
.plush-photo{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain;margin:12px 0 16px;border-radius:4px}
.title-duo{display:inline-block;width:clamp(42px,1.48em,85px);height:auto;vertical-align:middle;margin-inline-start:.19em;pointer-events:none}
#welcome .title-duo{width:clamp(52px,.92em,102px);transform:rotate(5deg);vertical-align:baseline;margin-inline-start:.04em}
#cover .title-duo{width:clamp(54px,.95em,112px);margin-inline-start:.1em}
@media(max-width:480px){.heading .title-duo{width:44px;margin-inline-start:8px}#cover h2{font-size:clamp(46px,14vw,66px)}}
nav a[aria-current="location"]{background:#d6ebfc;color:#173f61;border-radius:6px;box-shadow:0 0 0 5px #d6ebfc}
#cover{position:relative;padding-bottom:max(68px,5vw)}
#cover h2{width:fit-content;transition:color 1.6s ease}
@media(hover:hover){#cover h2:hover{color:#a8e6ff}}
.scroll-cue{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);display:grid;place-items:center;width:42px;height:42px;border-radius:50%;border:1px solid #d6ecffc2;color:white;background:#0d29448c;text-decoration:none;font:24px/1 sans-serif}
.scroll-cue span{animation:scroll-hint 2.8s ease-in-out infinite}
@keyframes scroll-hint{50%{transform:translateY(3px)}}
@media(prefers-reduced-motion:reduce){.scroll-cue span{animation:none}#cover h2{transition:none}}

.pages .heading h2,.zh-pages section>h2{display:flex;align-items:center;gap:clamp(7px,1vw,14px)}
.pages .heading h2 .title-duo,.zh-pages section>h2 .title-duo{flex:none;margin:0}
.pages section:nth-of-type(odd) .heading h2 .title-duo,.zh-pages section:nth-of-type(odd)>h2 .title-duo{order:-1}

```

## app.js

```javascript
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

```

## checkin.js

```javascript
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

```

## dress.js

```javascript
const canvas=document.getElementById('look'), ctx=canvas.getContext('2d');
const names=['特来骑','咕噜酱'];
const wardrobe={
 '头部':['不佩戴','海蓝贝雷帽','樱桃发夹','奶油金蝴蝶结'],
 '上衣':['原造型','深海蓝','云朵白','丁香紫'],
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
 if(shirt){
  const cut=i?'M-96 -1 Q-66 20 0 18 Q54 19 91 -4 Q121 -2 135 23 L126 45 L97 40 L94 64 Q65 77 1 70 Q-58 78 -99 62 L-101 39 L-129 44 L-139 24 Q-127 4 -96 -1Z':'M-67 15 Q-24 41 8 32 Q40 32 66 12 Q88 12 104 24 L97 44 L77 39 L71 100 Q10 116 -69 102 L-77 40 L-98 45 L-104 26 Q-92 16 -67 15Z';
  shape(cut,['','#436a91','#fffdfa','#aa92c5'][shirt]);
  shape(i?'M-85 5 Q-9 47 82 4 M-89 58 Q0 73 84 60':'M-59 21 Q4 53 59 19 M-64 96 Q0 106 65 94',null,'#b9cfe1',3);
 }
 if(!i&&!shirt){shape('M62 28 L-22 85',null,'#977285');shape('M-44 77 Q-64 66 -67 88 Q-65 108 -44 117 Q-20 102 -20 85 Q-21 69 -44 77Z','#e66e79');shape('M-55 77 l6 -9 5 8 8 -7 0 11', '#74a682')}
 const head=outfit['头部'];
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
 draw();document.getElementById('feedback').textContent='';
}
document.getElementById('reset').onclick=()=>{looks.splice(0,2,{},{});character=0;category='头部';render();document.getElementById('feedback').textContent='已恢复两只玩偶的初始造型。'};
document.getElementById('save').onclick=()=>canvas.toBlob(blob=>{if(!blob)return;const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Cherry-赴约搭配.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);document.getElementById('feedback').textContent='搭配图已生成。'},'image/png');
render();

```

## places-data.js

```javascript
const places = [{"region": "国内打卡", "city": "澳门", "category": "街区与地标", "name": "晃记饼家", "address": "氹仔官也街14号旧城区", "note": "金桃酥制作机位"}, {"region": "国内打卡", "city": "澳门", "category": "街区与地标", "name": "澳门大赛车博物馆", "address": "大堂区高美士街431号", "note": "场馆互动展区"}, {"region": "国内打卡", "city": "澳门", "category": "街区与地标", "name": "咖啡看台 Grandstand Café", "address": "大赛车博物馆入口左手边", "note": "咖啡打卡"}, {"region": "国内打卡", "city": "澳门", "category": "街区与地标", "name": "望厦迎宾馆", "address": "澳门望厦山", "note": "进门左手1995花纹瓷砖墙"}, {"region": "国内打卡", "city": "澳门", "category": "街区与地标", "name": "望厦迎宾馆学院餐厅 UTM Café", "address": "花地玛堂区望厦山", "note": "供稿提示：11:30开始营业"}, {"region": "国内打卡", "city": "澳门", "category": "街区与地标", "name": "伦敦人海底捞", "address": "澳门伦敦人", "note": "同款餐厅"}, {"region": "国内打卡", "city": "澳门", "category": "街区与地标", "name": "荔枝碗船厂片区", "address": "圣方济各堂区荔枝碗马路1号", "note": "路环码头附近"}, {"region": "国内打卡", "city": "重庆", "category": "渝中区", "name": "白象居", "address": "重庆渝中区白象居", "note": "老居民楼，杂志取景地，无电梯"}, {"region": "国内打卡", "city": "重庆", "category": "渝中区", "name": "思远coffee", "address": "白象居4号楼15-15", "note": "白象居外景楼梯打卡点就在店外"}, {"region": "国内打卡", "city": "重庆", "category": "渝中区", "name": "揽胜亭", "address": "重庆渝中区揽胜亭", "note": "可俯瞰嘉陵江、打卡李子坝轻轨"}, {"region": "国内打卡", "city": "重庆", "category": "永川区", "name": "乐和乐都", "address": "重庆永川区乐和乐都", "note": "动物主题乐园，熊猫馆打卡点，离主城较远"}, {"region": "国内打卡", "city": "重庆", "category": "重庆美食", "name": "地下之城老火锅", "address": "重庆地下之城老火锅", "note": "同款桌台48号，红汤九宫格"}, {"region": "国内打卡", "city": "重庆", "category": "重庆美食", "name": "咖咖火锅（老店）", "address": "重庆咖咖火锅老店", "note": "供稿提示：16:00后营业，推荐鸡爪、胸口油"}, {"region": "国内打卡", "city": "重庆", "category": "重庆美食", "name": "雷血旺老火锅（龙头寺店）", "address": "重庆龙头寺", "note": "高汤锅底，适合不吃太辣"}, {"region": "国内打卡", "city": "重庆", "category": "重庆美食", "name": "馋虫地摊火锅（黄泥磅）", "address": "重庆黄泥磅", "note": "自选称重模式"}, {"region": "国内打卡", "city": "上海", "category": "同款餐饮", "name": "御宝轩（益丰·外滩源店）", "address": "黄浦区北京东路99号益丰·外滩源4层402–403号", "note": "同款打卡：走廊门口拍照机位。照片参考你提供的伯贤同款图。"}, {"region": "国内打卡", "city": "上海", "category": "同款餐饮", "name": "Matcha Wang（HAI550店）", "address": "黄浦区淮海中路550号HAI550商场L1层2号", "note": "同款饮品：小羊莉莉。"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "INB100（个人公司）", "address": "江南区论岘路557", "note": "公司外观"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "SM旷野", "address": "城东区往十里路83-21", "note": "KWANGYA"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "SM手印墙", "address": "江南区三成洞159-9", "note": "Ktown4u COEX对面"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "Ktown4u COEX", "address": "江南区永东大路513", "note": "专辑与周边店"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "EXO小熊", "address": "狎鸥亭罗德奥站2号口对面街口", "note": "街头打卡点"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "汉江公园（盘浦 / 麻浦）", "address": "首尔盘浦、麻浦汉江公园", "note": "江边散步同款机位"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "汉南大桥、UN Village", "address": "首尔汉南大桥、UN Village", "note": "夜景打卡点"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "乐天世界（롯데월드 어드벤처）", "address": "松坡区奥林匹克路240", "note": "旋转木马同款"}, {"region": "韩国打卡", "city": "首尔", "category": "机构 / 地标", "name": "N首尔塔（南山塔）", "address": "龙山区南山公园路173", "note": "首尔经典夜景打卡地"}, {"region": "韩国打卡", "city": "首尔", "category": "服饰 / 香氛 / 体验店", "name": "GOAL STUDIO", "address": "江南区狎鸥亭路10街7", "note": "同款服饰帽子鞋"}, {"region": "韩国打卡", "city": "首尔", "category": "服饰 / 香氛 / 体验店", "name": "SW19 RET调香店", "address": "龙山区梨泰院路49街14-3 1层", "note": "圣水、明洞也有分店"}, {"region": "韩国打卡", "city": "首尔", "category": "服饰 / 香氛 / 体验店", "name": "RETTRE", "address": "麻浦区新村路4街22 8 2층", "note": "DIY调香香水；门牌与楼层待复核"}, {"region": "韩国打卡", "city": "首尔", "category": "服饰 / 香氛 / 体验店", "name": "What's up练歌厅", "address": "松坡区蚕室洞191-73楼", "note": "供稿门牌待复核"}, {"region": "韩国打卡", "city": "首尔", "category": "汉堡 / 炸鸡 / 简餐", "name": "Daily Pix（瑞草店 데일리픽스 서초점）", "address": "서울 서초구 서초동 1306-12", "note": "双层芝士汉堡、鸡肉条、鸡翅、辣椒芝士薯条、玉米沙拉"}, {"region": "韩国打卡", "city": "首尔", "category": "汉堡 / 炸鸡 / 简餐", "name": "mom's touch（明洞店）", "address": "서울 중구 명동2가 52-18", "note": "手枪鸡腿、芝士球、玉米沙拉、芝士薯条、可乐"}, {"region": "韩国打卡", "city": "首尔", "category": "汉堡 / 炸鸡 / 简餐", "name": "puradak炸鸡（明洞店）", "address": "서울 중구 명동7가21번지", "note": "青阳辣椒美乃滋炸鸡；供稿地址与BHC相同，门牌待复核"}, {"region": "韩国打卡", "city": "首尔", "category": "汉堡 / 炸鸡 / 简餐", "name": "BHC炸鸡（明洞总店）", "address": "서울 중구 명동7가21번지", "note": "芝士粉炸鸡、芝士球；供稿门牌待复核"}, {"region": "韩国打卡", "city": "首尔", "category": "汉堡 / 炸鸡 / 简餐", "name": "School Food（明洞店）", "address": "中区明洞2街31-1 M PLAZA5楼", "note": "午餐肉鸡蛋卷、泡菜冷面、辣奶油年糕意面、甜辣饺子"}, {"region": "韩国打卡", "city": "首尔", "category": "汉堡 / 炸鸡 / 简餐", "name": "BBQ炸鸡", "address": "首尔 BBQ炸鸡", "note": "外卖款：黄金橄榄炸鸡、BBQ套餐、芝士蒜香酱料"}, {"region": "韩国打卡", "city": "首尔", "category": "面包 / 咖啡 / 甜品", "name": "paris croissant 巴黎可颂（UN Village店）", "address": "龙山区汉南洞85-7", "note": "三明治、热洋甘菊茶"}, {"region": "韩国打卡", "city": "首尔", "category": "面包 / 咖啡 / 甜品", "name": "Daison D'etre 레종데트르", "address": "龙山区梨泰院路42街62", "note": "圣诞直播同款小蛋糕"}, {"region": "韩国打卡", "city": "首尔", "category": "面包 / 咖啡 / 甜品", "name": "테디뵈르하우스 용산점", "address": "한강대로40가길 42 1층", "note": "面包店，伯贤曾签名"}, {"region": "韩国打卡", "city": "首尔", "category": "面包 / 咖啡 / 甜品", "name": "&meal 圣水店（앤드밀 성수점）", "address": "성동구 연무장3길 5-1 3층", "note": "同款三明治，泡泡外卖同款"}, {"region": "韩国打卡", "city": "首尔", "category": "面包 / 咖啡 / 甜品", "name": "tongue space", "address": "성동구 성수로 82 2F", "note": "Bambi拍摄咖啡店"}, {"region": "韩国打卡", "city": "首尔", "category": "汤面 / 粉类", "name": "24小时土豆脊骨汤（24시뼈다귀감자탕）", "address": "용산구 대사관로73 1층", "note": "脊骨汤"}, {"region": "韩国打卡", "city": "首尔", "category": "汤面 / 粉类", "name": "한남콩콩", "address": "龙山区德寿堂路22", "note": "豆浆面（2026.05.12泡泡同款）"}, {"region": "韩国打卡", "city": "首尔", "category": "汤面 / 粉类", "name": "선주면옥", "address": "중랑구 망우로231 1층", "note": "冷面（2026.06.24泡泡同款）"}, {"region": "韩国打卡", "city": "首尔", "category": "汤面 / 粉类", "name": "Emối Jongro 에머이 종로본점（钟阁总店）", "address": "종로구 종로12길6-20", "note": "河粉"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "강강술래 청담점（强羌水越来清潭店）", "address": "江南区岛山大路535", "note": "啵官汉江同款烤肉"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "병위갈비 兵卫烤肉店（狎鸥亭店）", "address": "강남구 압구정동148-11", "note": "烤肉店"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "영동교집 청담직영점", "address": "강남구 선릉로148길11", "note": "200510泡泡"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "매복식당", "address": "광진구 아차산로57길10-1 1층", "note": "220127泡泡"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "압구정제주집", "address": "강남구 논현로152길36 1층", "note": "可向店家询问亲签复印件"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "하남돼지집", "address": "首尔江南区", "note": "勋也到访过；分店待确认"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "금돼지식당 金猪食堂", "address": "중구 다산로149", "note": "灿勋也去过"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "두루 Duru", "address": "강남구 선릉로148길28 5층", "note": "韩定食，灿勋到访"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "영천영화 청담점", "address": "岛山大路90길3 1층", "note": "韩牛店（220922）"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "주니네 츄러스", "address": "강남구 도산대로51길37", "note": "吉事果"}, {"region": "韩国打卡", "city": "首尔", "category": "烤肉 / 韩定食 / 生牛肉", "name": "단골집", "address": "龙山区梨泰院洞128-10", "note": "生牛肉"}, {"region": "韩国打卡", "city": "首尔", "category": "披萨", "name": "Bonny's Pizza Pub 보니스피자펍", "address": "송파구 송파대로49길52", "note": "夏威夷+培根肉末双拼披萨"}, {"region": "韩国打卡", "city": "首尔", "category": "披萨", "name": "보니스피자펍", "address": "용산구 신흥로3길2", "note": "披萨店"}, {"region": "韩国打卡", "city": "首尔", "category": "披萨", "name": "pizza gre 피자그래（狎鸥亭店）", "address": "강남구 압구정동12가15-2", "note": "仅外卖；土豆披萨（芝士卷边+玉米粒）"}, {"region": "韩国打卡", "city": "首尔", "category": "外卖 & 其他餐饮", "name": "두찜", "address": "首尔 두찜", "note": "番茄奶油炖鸡；具体分店待确认"}, {"region": "韩国打卡", "city": "首尔", "category": "外卖 & 其他餐饮", "name": "오육", "address": "首尔 오육", "note": "八道拌面；具体分店待确认"}, {"region": "韩国打卡", "city": "首尔", "category": "外卖 & 其他餐饮", "name": "롯데리아 乐天", "address": "首尔 롯데리아", "note": "韩牛烤肉汉堡包"}, {"region": "韩国打卡", "city": "首尔", "category": "外卖 & 其他餐饮", "name": "花廊", "address": "중구 을지로12길17 2층", "note": "260107泡泡"}, {"region": "韩国打卡", "city": "富川", "category": "伯贤老家", "name": "24小时庆熙宫脊骨汤店", "address": "부천시 오정구", "note": "脊骨汤店；具体门牌待确认"}, {"region": "韩国打卡", "city": "富川", "category": "伯贤老家", "name": "Shabu Ondam（샤부온담）", "address": "부천시 원미구 소향로241", "note": "家庭聚餐火锅店"}, {"region": "韩国打卡", "city": "富川", "category": "伯贤老家", "name": "伯贤小学 중흥초등학교", "address": "부천시 계남로214", "note": "学校外观"}, {"region": "韩国打卡", "city": "富川", "category": "伯贤老家", "name": "伯贤初中 중흥중학교", "address": "부천시 신흥로245", "note": "学校外观"}, {"region": "韩国打卡", "city": "富川", "category": "伯贤老家", "name": "伯贤高中 중원고등학교", "address": "부천시 도약로111", "note": "学校外观"}, {"region": "韩国打卡", "city": "济州岛", "category": "同款面馆", "name": "Pado面条", "address": "济州市老衡洞128-7", "note": "猪肉汤面，有伯贤&秀敏签名，供稿提示老衡站2号口步行3分钟"}, {"region": "海外打卡", "city": "马德里", "category": "Vlog City Walk", "name": "Han Gang", "address": "马德里普拉多博物馆旁", "note": "vlog开头出镜韩餐店"}, {"region": "海外打卡", "city": "马德里", "category": "Vlog City Walk", "name": "Gran Vía WOW商场", "address": "Gran Vía, 18, Centro, 28013 Madrid", "note": "VLOG里的绿色购物街取景地"}, {"region": "海外打卡", "city": "马德里", "category": "Vlog City Walk", "name": "C. de Fernando VI, 29", "address": "C. de Fernando VI, 29, Centro, 28004 Madrid", "note": "去找咖啡馆路上的街景点位"}, {"region": "海外打卡", "city": "马德里", "category": "Vlog City Walk", "name": "Fernán Gómez Centro Cultural de la Villa", "address": "Plaza de Colón, Madrid", "note": "白色雕塑打卡点，也是夜晚广场点位"}, {"region": "海外打卡", "city": "马德里", "category": "Vlog City Walk", "name": "La Bien Aparecida", "address": "Madrid La Bien Aparecida", "note": "餐厅咖啡馆，同款芝士蛋糕，可晚餐"}, {"region": "海外打卡", "city": "马德里", "category": "Vlog City Walk", "name": "夜晚广场", "address": "Fernán Gómez Centro Cultural de la Villa, Madrid", "note": "与第4处为同一地点，夜景打卡"}];
```

## quotes.js

```javascript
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

```

## section-nav.js

```javascript
const sectionNav = document.querySelector('nav');
const sectionLinks = [...sectionNav.querySelectorAll('a[href^="#"]')].map(link => ({
  link,
  section: document.getElementById(link.hash.slice(1))
}));
let pendingFrame = 0;
function highlightSection() {
  pendingFrame = 0;
  if (!sectionNav.getClientRects().length) return;
  const boundary = sectionNav.getBoundingClientRect().height + 16;
  let selected = sectionLinks[0];
  for (const item of sectionLinks) {
    if (item.section.getBoundingClientRect().top <= boundary) selected = item;
  }
  if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
    selected = sectionLinks[sectionLinks.length - 1];
  }
  for (const item of sectionLinks) {
    if (item === selected) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  }
}
function scheduleHighlight() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(highlightSection);
}
for (const event of ['scroll', 'resize', 'load', 'hashchange', 'pageshow']) {
  window.addEventListener(event, scheduleHighlight, {passive: true});
}
scheduleHighlight();

```

## song-room.js

```javascript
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

```

## spark.js

```javascript
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let last=0;
 document.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||motion.matches||performance.now()-last<105)return;
  last=performance.now();
  const star=document.createElement('span');star.className='spark-trail';star.textContent='✧';star.setAttribute('aria-hidden','true');
  star.style.left=event.clientX+'px';star.style.top=event.clientY+'px';document.body.append(star);
  setTimeout(()=>star.remove(),700);
 },{passive:true});
}

```
