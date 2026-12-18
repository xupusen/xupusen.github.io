'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
function switchMode(show) {
  $('#story').hidden = show;
  $('#software').hidden = !show;
  $('#experience').setAttribute('aria-pressed', show);
  $('#about').setAttribute('aria-pressed', !show);
  window.scrollTo(0,0);
}
$('#experience').onclick = () => switchMode(true);
$('#about').onclick = () => switchMode(false);
const service = window.LIVE_ENDPOINTS?.archive?.liveUrl;
if (/^https:\/\//i.test(service)) {
  $('#live').href = window.LIVE_ENDPOINTS.archive.liveUrl;
  $('#live').hidden = false;
}

const {clips, majors, universities} = archiveData;
const guides = [
  ['择业取舍','听说某个专业“好就业”，先问自己愿不愿意去？','好就业往往连着具体条件——驻场、倒班、常年出差或偏远工地。','找三份目标城市的真实招聘启事，把硬性条件逐条圈出来：能接受短期出差和能长期驻工地，往往会导向完全不同的选择。',2],
  ['实习校招','想进金融行业，大学假期该怎么挑实习？','别只看岗位头衔，先从你想弄懂的那块业务倒推。','面试前问清两件事：日常能否接触真实项目、有没有人带教。如果只是反复整理表格和贴发票，不妨再多比较几家机会。',8],
  ['考研决策','为了好找工作，到底值不值得考研？','先分清目标岗位写的是“研究生学历硬门槛”，还是“硕士优先”。','翻出意向单位近两年的校招简章核对专业与学历要求；如果本科阶段就能投递，还要把两三年学费、生活费与同步少掉的工作经验一起算进账里。',4],
  ['志愿防调剂','选一个专业组时，别只盯着最想去的那个专业','先摸清本省采用的是“院校专业组”还是“专业+院校”，以及调剂怎么落位。','把组内所有专业逐一列出来，核对选科与体检限报；凡是自己完全无法接受的专业，就要提前评估滑档与调剂风险，并按当年本省批次规则复核。',11]
];
const related = {'电气工程及其自动化':'电气工程','会计学':'会计','金融学':'金融机构','核工程与核技术':'核工程','数学与应用数学':'数学家','北京大学':'北大','复旦大学':'复旦'};
const records = new Map();
for (const [name] of [...majors,...universities]) {
  records.set(name, clips.filter(c=>c.text.includes(name) || (related[name] && c.text.includes(related[name]))));
}
const featured = {
  majors:['计算机科学与技术','临床医学','电气工程及其自动化','工程造价','新闻学','法学','会计学','信息与计算科学'],
  universities:['哈尔滨工程大学','中山大学','北京大学','复旦大学','清华大学','上海交通大学','浙江大学','南京大学']
};
function change(key) {
  if (key==='sources') key='dossier';
  $$('.tab-panel').forEach(el=>el.classList.toggle('active',el.id==='tab-'+key));
  $$('.nav-tab').forEach(el=>{
    if(el.classList.toggle('active',el.dataset.tab===key)) el.setAttribute('aria-current','page');
    else el.removeAttribute('aria-current');
  });
  window.scrollTo(0,0);
}
function watch(el,render) {
  let composing=false;
  el.oncompositionstart=()=>composing=true;
  el.oncompositionend=()=>{composing=false;render();};
  el.oninput=e=>{if(!composing&&!e.isComposing) render();};
}
function card(c, compact=false) {
  const stamp=new Date(c.sec*1000).toISOString().slice(11,19);
  return `<article class="qa-item ${compact?'is-compact':''}">
    <div class="qa-main"><h3 class="qa-q">${c.title}</h3>
    <p class="qa-excerpt">${c.text.split('。')[0]}${c.text.includes('。')?'。':''}</p>
    <details><summary>展开完整上下文</summary><p>${c.text}</p><p class="muted">前提提示 · ${c.note}</p></details>
    <details><summary>核对原话真伪</summary><p>本段为公开录屏的机器转写，未经逐字精校。建议从 ${stamp} 前后回听原片，亲自确认提问背景、发言对象与限定条件；上方问题标题由整理者归纳。</p>
    <form class="compare" data-clip="${clips.indexOf(c)}">
      <input aria-label="待核验说法" placeholder="粘贴听过的说法，比对这段转写" required maxlength="200">
      <button class="btn-ghost">比对文字</button></form>
      <p role="status"></p>
      <a target="_blank" rel="noopener" href="${c.before}">提前 20 秒听上下文 ↗</a></details></div>
    <aside class="qa-aside"><div>${c.source}</div><small>${c.date} · 公开录屏</small>
    <a href="${c.play}" target="_blank" rel="noopener">▶ ${stamp} 跳回原片 ↗</a></aside></article>`;
}
function row(key,item,selected) {
  const [name,code,group]=item, count=records.get(name).length;
  return `<button class="index-row ${name===selected?'is-selected':''}" data-key="${key}" data-code="${code}">
    <span class="index-name">${name}</span><span class="index-sub">${group}</span>
    <span class="index-count">${count?count+' 段':'查目录'} ›</span></button>`;
}
const directories={};
for(const key of Object.keys(featured)){
  const root=$('#tab-'+key), input=$('input',root), only=$('[type=checkbox]',root), filter=$('select',root);
  const list=$('.index-list',root), detail=$('aside',root), more=$('.btn-block',root);
  const all=archiveData[key].slice();
  const rank=([name])=>featured[key].indexOf(name);
  all.sort((a,b)=>(rank(a)<0?99:rank(a))-(rank(b)<0?99:rank(b)));
  for(const group of new Set(all.map(x=>x[2]))) filter.add(new Option(group,group));
  let limit=40, selected;
  function draw(code,expand=false){
    if(!expand)limit=40;
    const q=input.value.trim().toLowerCase();
    const matches=all.filter(x=>(!filter.value||x[2]===filter.value)&&(!only.checked||records.get(x[0]).length)&&x.join(' ').toLowerCase().includes(q));
    selected=matches.find(x=>x[1]===code)||matches[0];
    $('.list-count',root).textContent=matches.length+' 条';
    more.hidden=matches.length<=limit;
    list.innerHTML=matches.slice(0,limit).map(x=>row(key,x,selected[0])).join('');
    if(!selected){detail.textContent='当前目录下没有找到匹配项，可以换个关键词或清空筛选条件试试。';return;}
    const [name,id,group,sub]=selected, hits=records.get(name);
    detail.innerHTML=`<span class="guide-cat">${group} · ${id}</span><h2>${name}</h2><p>${sub}</p>
      <div class="checklist-box"><h4>报考前建议核对</h4>${key==='majors'?'查目标院校的培养方案、核心必修课，以及意向岗位对专业代码与学科门类的要求。':'查当年最新招生章程、具体专业的就读校区，以及本省历年招生计划与选科限制。'}</div>
      ${hits.map(c=>`<p class="guide-cat">${c.text.includes(name)?'转写提及全名':'相关语境提及 · '+related[name]}</p>`+card(c,true)).join('')||'<p>当前 16 段公开样本中暂未检索到对应转写，这里仅展示官方目录信息，不代表未被提及。</p>'}`;
  }
  watch(input,()=>draw());
  only.onchange=filter.onchange=()=>draw();
  more.onclick=()=>{limit+=40;draw(selected[1],true);};
  directories[key]=code=>{
    if(!root.classList.contains('active')){
      input.value=all.find(x=>x[1]===code)[0];only.checked=false;filter.value='';change(key);draw(code);
    }else draw(code,true);
    if(innerWidth<960)detail.scrollIntoView();
  };
  draw();
}
function quick(key){
  $$('[data-quick]').forEach(b=>b.setAttribute('aria-selected',b.classList.toggle('active',b.dataset.quick===key)));
  $('#quickMoreBtn').textContent=key==='majors'?'进入专业库 ›':'进入院校库 ›';
  $('#quickMoreBtn').onclick=()=>change(key);
  $('#quickIndexList').innerHTML=featured[key].map(name=>'<li>'+row(key,archiveData[key].find(x=>x[0]===name))+'</li>').join('');
}
quick('majors');
$('#homeGuideList').innerHTML=guides.map(([cat,title,brief],i)=>`<button class="guide-row" data-guide="${i}"><div class="guide-cat">${cat}</div><h3 class="guide-title">${title}</h3><p class="guide-brief">${brief}</p></button>`).join('');
$('#guides').innerHTML=guides.map(([cat,title,brief,note,i],j)=>`<article class="fw-card" id="guide${j}"><span class="guide-cat">${cat}</span><h3>${title}</h3><p>${brief}${note}</p><details><summary>展开对应录屏出处</summary>${card(clips[i],true)}</details></article>`).join('');
$('#feed').innerHTML=clips.map(c=>card(c)).join('');
const input=$('#heroSearchInput'), panel=$('#heroSearchPanel');
const match=(c,q)=>[c.title,c.text,c.note,c.date,c.url,c.source].join(' ').toLowerCase().includes(q);
function search(category='录屏'){
  const q=input.value.trim().toLowerCase();
  panel.classList.toggle('hidden',!q);
  $('#heroSearchClearBtn').classList.toggle('hidden',!q);
  $$('.entry-strip,.ref-band,.qa-band').forEach(el=>el.hidden=!!q);
  if(!q)return;
  const groups={'录屏':clips.filter(c=>match(c,q)), '专业':majors.filter(x=>x.join(' ').toLowerCase().includes(q)), '院校':universities.filter(x=>x.join(' ').toLowerCase().includes(q))};
  if(!groups[category].length)category=Object.keys(groups).find(k=>groups[k].length)||category;
  const nav=$('#heroSearchNav');
  nav.classList.remove('hidden');
  nav.innerHTML=Object.entries(groups).map(([k,v])=>`<button class="pill ${category===k?'active':''}" data-cat="${k}" ${v.length?'':'disabled'}>${k} ${v.length}</button>`).join('');
  const hits=groups[category];
  $('#heroSearchBody').innerHTML=hits.slice(0,40).map(x=>category==='录屏'?card(x):row(category==='专业'?'majors':'universities',x)).join('')+(hits.length>40?'<p class="muted" style="margin-top:12px">当前展示前 40 条匹配，输入更具体的关键词可缩小范围。</p>':'')||'<p class="muted" style="margin-top:12px">公开样本中暂未找到匹配内容，可以试试搜“就业”“计算机”或具体校名。</p>';
}
watch(input,()=>search());
$('#heroSearchForm').onsubmit=e=>{e.preventDefault();search();if(input.value.trim())panel.scrollIntoView();};
$('#heroSearchClearBtn').onclick=$('#heroSearchCloseBtn').onclick=()=>{input.value='';search();input.focus();};
function catalog(){
  const q=$('#sources').value.trim().toLowerCase();
  $('#catalog').innerHTML=clips.filter(c=>match(c,q)).sort((a,b)=>b.date.localeCompare(a.date)).map(c=>`<details class="official-index"><summary>${c.date}　${c.source}</summary>${card(c)}</details>`).join('')||'<p class="muted">当前条件下暂无匹配的公开录屏来源。</p>';
}
watch($('#sources'),catalog);catalog();
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if(d.tab||d.tabJump){
    if(d.tabJump==='home'){input.value='';search();}
    change(d.tab||d.tabJump);
  }
  if(d.key)directories[d.key](d.code);
  if(d.quick)quick(d.quick);
  if(d.cat)search(d.cat);
  if(d.scenario)change({major:'majors',university:'universities',guides:'frameworks'}[d.scenario]);
  if(d.guide){change('frameworks');$('#guide'+d.guide).scrollIntoView();}
  if(d.hotQuery){input.value=d.hotQuery;search();}
});
$('#spotlightOpenBtn').onclick=()=>{change('home');input.focus();input.select();};
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('#software').hidden){e.preventDefault();$('#spotlightOpenBtn').click();}
});
$('#themeToggleBtn').onclick=()=>{
  const dark=document.documentElement.dataset.theme!=='dark';
  document.documentElement.dataset.theme=dark?'dark':'light';
  $('#themeToggleBtn').setAttribute('aria-pressed',dark);
  $('#themeIconSun').classList.toggle('hidden',!dark);
  $('#themeIconMoon').classList.toggle('hidden',dark);
};

document.addEventListener('submit',e=>{
  const form=e.target;
  if(!form.matches('.compare'))return;
  e.preventDefault();
  const normalize=s=>s.replace(/[\s，。；！？、,.!？“”]/g,'');
  const phrase=normalize($('input',form).value);
  const found=normalize(clips[form.dataset.clip].text).includes(phrase);
  form.nextElementSibling.textContent=!phrase?'请先粘贴或输入一句需要比对的说法。':found?
    '这段转写里能找到连续匹配（已忽略常见标点），但仍建议点击下方链接回听原片，确认前后语境。':
    '这段转写里未出现完全连续的词句——可能是口头转述、机器转写同音误差，或出自其他场次，不能仅凭此判断真假。';
});
