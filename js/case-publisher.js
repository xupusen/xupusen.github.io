'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer;
function toast(message) { const box=$('#toast'); box.textContent=message; box.hidden=false; clearTimeout(toastTimer); toastTimer=setTimeout(()=>box.hidden=true, 5000); }
function accountName(a){return a.nickname || a.label || a.alias;}
function statusName(s){return ({waiting:'待确认',paused:'已暂停',running:'进行中',completed:'已完成',cancelled:'已取消',queued:'待执行',submitted:'已提交',uncertain:'待核对',failed:'未提交',verifying:'等待验证',login_needed:'需要登录'})[s] || s;}
function setView(){let name=location.hash.replace('#view-','');if(!['publish','comments','accounts'].includes(name))name='publish';$$('.view').forEach(el=>el.hidden=el.id!=='view-'+name);$$('.rail nav a').forEach(a=>{if(a.getAttribute('href')==='#view-'+name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
function setTab(name){$$('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===name)));['pending','progress','library'].forEach(n=>$('#tab-'+n).hidden=n!==name);}
function tagsText(tags){return (tags||[]).join('，');}
function tagsList(text){return text.split(/[,，\n]+/).map(t=>t.trim().replace(/^#/,'')).filter(Boolean);}
function formatTime(s){return s?String(s).replace('T',' ').slice(0,16):'';}
function isScheduleSoonOrExpired(s){if(!s)return false;const ms=Date.parse(String(s).replace(' ','T')+':00+08:00');return !Number.isNaN(ms)&&(ms-Date.now())<3600*1000;}
function toInputTime(s){return s?String(s).trim().replace(' ','T').slice(0,16):'';}
function beijingPreset(mode){
  if(mode==='now')return '';
  const nowMs=Date.now()+8*3600*1000;
  const iso=ms=>new Date(ms).toISOString();
  if(mode==='2h')return iso(nowMs+120*60*1000).slice(0,16);
  const todayStr=iso(nowMs).slice(0,10), tomorrowStr=iso(nowMs+86400*1000).slice(0,10);
  if(mode==='today21'){
    const cand=`${todayStr}T21:15`;
    return Date.parse(cand+':00+08:00')-Date.now()>70*60*1000?cand:`${tomorrowStr}T21:15`;
  }
  if(mode==='tomorrow12')return `${tomorrowStr}T12:15`;
  if(mode==='tomorrow18')return `${tomorrowStr}T18:30`;
  return '';
}
function planCard(plan,item,task){
 const p=task.post, key=item.batch, page=state.pages[key]||0, edit=plan.state==='waiting';

 const accOptions=state.accounts.map(a=>`<option value="${esc(a.alias)}" ${a.alias===task.alias?'selected':''}>${esc(accountName(a))} (${esc(a.alias)})</option>`).join('');
 const modeLabel=plan.schedule_mode==='smart_peak'?'智能峰值':plan.schedule_mode==='burst'?'峰值迸发':p.schedule?'定时':'立即发布';
 const expiredWarn=edit&&isScheduleSoonOrExpired(p.schedule)?'<span class="pill warn">排期已临近或过期</span>':'';
 return `<article class="plan-card ${state.dirty.has(key)?'is-dirty':''}" data-batch="${esc(key)}" data-plan="${esc(plan.plan_id)}" data-alias="${esc(task.alias)}"><div class="card-image"><button class="art" data-cmd="zoom-image" aria-label="放大预览">${art(p.deck,page)}</button><div class="image-controls"><button data-cmd="image-prev" aria-label="上一张">←</button><span>${page+1} / ${p.images.length}</span><button data-cmd="image-next" aria-label="下一张">→</button></div></div><div class="card-copy"><div class="card-meta"><span class="pill">${esc(task.nickname||task.alias)}</span><span class="pill">${esc(formatTime(p.schedule)||'确认后立即发布')}</span><span class="pill">${esc(modeLabel)}</span>${expiredWarn}</div>${edit?`<div class="edit-grid"><label>发布账号<select data-field="account" aria-label="发布账号">${accOptions}</select></label><label>发布时间（北京时间）<input type="datetime-local" data-field="schedule" aria-label="发布时间" value="${esc(toInputTime(p.schedule))}"><div class="preset-row"><button type="button" class="chip-btn" data-cmd="sched-preset" data-mode="now">立即</button><button type="button" class="chip-btn" data-cmd="sched-preset" data-mode="2h">+2小时</button><button type="button" class="chip-btn" data-cmd="sched-preset" data-mode="today21">下次 21:15</button><button type="button" class="chip-btn" data-cmd="sched-preset" data-mode="tomorrow12">明 12:15</button><button type="button" class="chip-btn" data-cmd="sched-preset" data-mode="tomorrow18">明 18:30</button></div></label></div>`:''}<div class="copy-fields"><label>标题<input data-field="title" maxlength="20" value="${esc(p.title)}" ${edit?'':'disabled'}></label><label>正文<textarea data-field="body" maxlength="1000" ${edit?'':'disabled'}>${esc(p.body)}</textarea></label><label>话题标签（逗号分隔）<input data-field="tags" value="${esc(tagsText(p.tags))}" ${edit?'':'disabled'}></label></div><div class="validation">${edit?'确认前可随时调整账号、排期与文案；改动后请先保存，再进入发前核对。':'当前计划已暂停，继续提交前请先核对平台实际发布状态。'}</div>${edit?'<div class="copy-actions"><button class="button secondary" data-cmd="save-copy">保存修改</button><button class="button danger-text" data-cmd="remove-item">移除此篇</button></div>':''}</div></article>`;
}
function switchMode(show) {
  $('#story').hidden = show;
  $('#software').hidden = !show;
  $('#experience').setAttribute('aria-pressed', show);
  $('#about').setAttribute('aria-pressed', !show);
  window.scrollTo(0,0);
}
$('#experience').onclick = () => switchMode(true);
$('#about').onclick = () => switchMode(false);
const service = window.LIVE_ENDPOINTS?.publisher?.liveUrl;
if (/^https:\/\//i.test(service)) {
  $('#live').href = window.LIVE_ENDPOINTS.publisher.liveUrl;
  $('#live').hidden = false;
}

const state={
  accounts:[
    {alias:'notes',nickname:'纸上研究室',identity_verified:true},
    {alias:'field',nickname:'周末散步社',identity_verified:true},
    {alias:'draft',nickname:'灵感收集站',identity_verified:false}
  ],
  dirty:new Set(),pages:{},plans:[],serial:37
};
const decks=[
  ['合上书再动笔的读书笔记法','读书笔记','以前看书总爱边读边抄金句，抄满半本却记不住几句。后来改成“合上书再写”：读完一章先凭记忆复述一个例子，隔天再对照补上页码和自己的反问，留下的才是真能用上的笔记。','先合上书，只写记住的例子','补回原书页码，顺手记下疑问','隔三天再回看，删掉空泛摘抄'],
  ['周末傍晚走一趟老城河岸线','城市漫步','不想赶景点打卡的时候，我最喜欢下午五点从老车站出发，沿着树荫慢慢走到河边。不设终点，也不急着拍照，挑一张风刚好吹过的长椅坐二十分钟，一周的紧绷感就散了大半。','五点出老车站，避开正午暴晒','沿着梧桐树荫，慢走两公里路','在河边长椅上，看天色暗下来'],
  ['书桌减法清单：腾出一半桌面','书桌整理','桌面越堆越满，人坐在电脑前反而越容易分心。周末花十五分钟做一次减法：一周没碰过的物件先收进抽屉，只留常用纸笔，再把充电线理顺藏到桌沿后，打开灯那一刻会安静很多。','收走一周之内，没碰过的杂物','手边只留一支，顺手的笔和本','把电源线归拢，视线立刻清爽'],
  ['周日晚十分钟，复盘三个问题','每周复盘','长篇复盘模板很难坚持超过三周，现在我只留周日睡前十分钟回答这三个问题：什么值得留、什么该停下、明天第一件做什么。不求写得漂亮，能帮下周少一点内耗就够了。','这周哪件小事，做完心里踏实','哪块耗神事务，下周可以停掉','周一上午九点，先推进哪一步']
].map(([title,tag,body,...pages],i)=>({title,tag,body,pages:[title,...pages],style:i}));
// Demo history and pending drafts live only for this page session.
const log=[
  {alias:'notes',title:'一周读书摘录怎么回看最省力',status:'submitted',time:'昨天 20:10'},
  {alias:'field',title:'雨后傍晚去看一次河岸日落',status:'uncertain',time:'昨天 18:30'},
  {alias:'notes',title:'用了两年的书桌小物件清单',status:'failed',time:'周一 10:00'},
  {alias:'field',title:'不绕路的午后手冲咖啡散步线',status:'queued',time:'明天 15:00'}
];
const accounts=alias=>state.accounts.find(a=>a.alias===alias);
const used=alias=>log.filter(r=>r.alias===alias&&['submitted','queued','uncertain'].includes(r.status)).length;
const display=alias=>esc(accountName(accounts(alias)))+' ('+esc(alias)+')';
const options=()=>state.accounts.map(a=>`<option value="${esc(a.alias)}">${display(a.alias)}</option>`).join('');
function art(deck,index){
  if(deck.photos) return deck.photos[index].outerHTML;
  const [bg,ink,accent]=[['#f6eddb','#202c50','#ec603e'],['#153e37','#f3f1cf','#e3eb81'],['#e4edff','#193572','#567ce6'],['#351e37','#fff5e9','#f7ad84']][deck.style];
  const lines=Array.from(deck.pages[index]).slice(0,28).join('').match(/.{1,7}/gu)||[];
  return `<svg viewBox="0 0 360 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(deck.pages[index])}" style="background:${bg};color:${ink}">
    <g fill="currentColor" font-family="Microsoft YaHei,sans-serif">
    <text x="24" y="36" font-size="12" letter-spacing="2">FIELD NOTES　/　${esc(deck.tag.slice(0,8))}</text>
    <text x="334" y="36" text-anchor="end" font-size="14">0${index+1}</text>
    <path d="M24 52H336 M24 436H336" stroke="currentColor"/>
    ${lines.map((line,i)=>`<text x="22" y="${111+i*45}" font-size="40" font-weight="900">${esc(line)}</text>`).join('')}
    <circle cx="${260-index*32}" cy="303" r="70" fill="${accent}"/>
    <g transform="translate(44 318) rotate(${-11+index*4} 110 35)">
    ${[0,1,2].map(i=>`<rect x="${i*10}" y="${i*24}" width="208" height="26" rx="10" stroke="currentColor" stroke-width="4" fill="${i===1?ink:bg}"/><path d="M38 ${i*24+13}h150" stroke="${i===1?bg:ink}" stroke-width="2"/>`).join('')}</g>
    <text x="24" y="461" font-size="12" letter-spacing="2">STUDIO EDITION</text><text x="336" y="461" font-size="12" text-anchor="end">${index+1} / ${deck.pages.length}</text></g></svg>`;
}
function create(deck,alias,title=deck.title,body=deck.body,tags=[deck.tag]){
  const id='P-'+(++state.serial);
  state.plans.unshift({id,alias,post:{deck,title,body,tags,schedule:'',images:deck.pages}});
}
create(decks[1],'field');create(decks[0],'notes');
function planMarkup(plan){
  const {id,alias,post}=plan;
  return `<section class="plan-group"><div class="plan-heading"><div><h2>待确认图文 · 1 篇</h2>
    <span class="plan-id">计划 ${id} · 等待人工放行</span></div></div>
    ${planCard({state:'waiting',plan_id:id},{batch:id},{post,alias,nickname:accountName(accounts(alias))})}
    <div class="plan-actions"><button class="button primary" data-cmd="review-plan">核对无误，进入发前确认</button>
    <button class="button secondary" data-cmd="cancel-plan">取消此计划</button></div></section>`;
}
function pending(){
  $('#pending-count').textContent=state.plans.length;
  const keep = new Map($$('.plan-group').map(g=>[$('.plan-card',g).dataset.plan,g]));
  const list=$('#pending-list');
  list.replaceChildren();
  for(const plan of state.plans){
    if(keep.has(plan.id))list.append(keep.get(plan.id));
    else list.insertAdjacentHTML('beforeend',planMarkup(plan));
  }
  if(!state.plans.length)list.innerHTML='<div class="empty">当前没有待确认的发布计划，可以从「HTML 作品库」挑选作品一键生成。</div>';
}
function historyList(){
  const alias=$('#history-account').value, status=$('#history-state').value;
  $('#history-list').innerHTML=log.filter(r=>(!alias||alias===r.alias)&&(!status||status===r.status)).map(r=>
    `<div class="history-row"><div><strong>${esc(r.title)}</strong><p class="muted">${display(r.alias)} · ${r.time} ${r.id||''}</p></div><span class="pill">${statusName(r.status)}</span></div>`
  ).join('')||'<p class="notice">当前筛选条件下没有对应的发布记录。</p>';
}
function library(){
  $('#deck-list').innerHTML=decks.map((d,i)=>`<article class="deck-card" data-index="${i}">
    <button class="art" data-cmd="preview" aria-label="预览 ${esc(d.title)}">${art(d,0)}</button>
    <div class="deck-content"><strong>${esc(d.title)}</strong><p class="muted">${d.pages.length} 页 · 3:4 竖图 · 可翻页预览</p>
    <select aria-label="作品发布账号">${options()}</select>
    <div class="deck-actions"><button class="button primary" data-cmd="compose">生成待发计划</button>
    <button class="button secondary" data-cmd="preview">翻页预览</button></div></div></article>`).join('');
}
let preview,index;
function flip(delta){
  index=(index+delta+preview.pages.length)%preview.pages.length;
  $('#deck-preview').innerHTML=`<div class="art">${art(preview,index)}</div>`;
  $('#deck-page').textContent=(index+1)+' / '+preview.pages.length;
}
function openDeck(deck,page=0){
  preview=deck;index=page;flip(0);
  $('#deck-dialog-title').textContent=deck.title;
  $('#deck-dialog').showModal();
}
$('#deck-prev').onclick=()=>flip(-1);
$('#deck-next').onclick=()=>flip(1);
$('#deck-dialog').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))flip(e.key==='ArrowLeft'?-1:1);};
function dirty(card){
  state.dirty.add(card.dataset.plan);
  card.classList.add('is-dirty');
  $('.validation',card).textContent='内容有未保存的改动，请先点击“保存修改”，再进入发前确认。';
}
document.addEventListener('input',e=>{
  if(e.target.matches('[data-field]'))dirty(e.target.closest('.plan-card'));
});
function issue({alias,post}){
  if(!accounts(alias)?.identity_verified)return '拦截：该账号尚未完成身份核验，请先到「账号」页核验后再排期。';
  if(post.deck?.photos?.some(img=>!img.naturalWidth))return '拦截：有配图未能正常加载，请检查本地图片文件是否损坏。';
  if(!post.title.trim()||!post.body.trim())return '拦截：标题和正文不能为空，请补全后再继续。';
  if(isScheduleSoonOrExpired(post.schedule))return '拦截：定时发布需至少提前 1 小时，以免排队来不及人工复核。';
  if(log.some(r=>r.alias===alias&&r.status!=='failed'&&(r.deck===post.deck||r.title===post.title.trim())))return '重复拦截：这个账号已有同款作品或相同标题的记录，请先核对发布记录避免发重。';
  if(used(alias)>=3)return '额度拦截：该演示账号已用满 3 篇模拟额度，可切换其他已核验账号继续体验。';
  return '';
}
let reviewing;
const verify=$('#verify'), confirmBtn=$('#confirm-publish');
function check(){
  const error=issue(reviewing)||(verify.value!==reviewing.id?'请亲手输入完全一致的计划编号 '+reviewing.id+' 以确认放行':'');
  $('#warning').textContent=error;
  confirmBtn.disabled=!!error;
  return !error;
}
verify.oninput=check;
confirmBtn.onclick=()=>{
  if(!reviewing||!state.plans.includes(reviewing)||!check())return;
  const {alias,id,post}=reviewing;
  log.unshift({alias,id,deck:post.deck,title:post.title,status:post.schedule?'queued':'submitted',time:formatTime(post.schedule)||'刚刚 · 模拟提交'});
  state.plans=state.plans.filter(x=>x!==reviewing);
  reviewing=null;
  $('#confirm-dialog').close();
  $('#history-state').value='';$('#history-account').value='';
  pending();historyList();drawAccounts();setTab('progress');
  toast('已完成本地模拟提交，已写入下方发布记录，未向任何平台发送。');window.scrollTo(0,0);
};
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  const d=button.dataset;
  if(d.close)return $('#'+d.close).close();
  if(d.tab)return setTab(d.tab);
  if(d.drawerTab){
    $$('[data-drawer-tab]').forEach(el=>el.classList.toggle('active',el===button));
    $('#drawer-import').hidden=d.drawerTab!=='import';
    $('#manual-form').hidden=d.drawerTab!=='manual';
  }
  const deckCard=button.closest('.deck-card');
  if(deckCard){
    const deck=decks[deckCard.dataset.index], alias=$('select',deckCard).value;
    if(d.cmd==='preview')return openDeck(deck);
    if(state.plans.some(p=>p.alias===alias&&p.post.deck===deck))return toast('重复拦截：该账号的待确认列表里已有这份作品，无需重复生成。');
    const error=issue({alias,post:deck});
    if(error)return toast(error);
    create(deck,alias);pending();setTab('pending');window.scrollTo(0,0);return;
  }
  const group=button.closest('.plan-group');
  if(!group)return;
  const card=$('.plan-card',group),id=card.dataset.plan,plan=state.plans.find(p=>p.id===id);
  const field=name=>$('[data-field="'+name+'"]',card);
  const deck=plan.post.deck,page=state.pages[id]||0;
  switch(d.cmd){
    case 'zoom-image':return openDeck(deck,page);
    case 'image-prev':case 'image-next':{
      const n=deck.pages.length;
      const i=state.pages[id]=(page+n+(d.cmd==='image-prev'?-1:1))%n;
      $('.art',card).innerHTML=art(deck,i);
      $('.image-controls span',card).textContent=(i+1)+' / '+n;return;
    }
    case 'sched-preset':field('schedule').value=beijingPreset(d.mode);dirty(card);return;
    case 'save-copy':{
      const alias=field('account').value;
      const post={...plan.post,title:field('title').value.trim(),body:field('body').value.trim(),schedule:field('schedule').value,tags:tagsList(field('tags').value)};
      const error=issue({alias,post});
      if(error)return toast(error);
      plan.alias=alias;plan.post=post;state.dirty.delete(id);group.outerHTML=planMarkup(plan);return toast('修改已暂存在本页，可以点击下方按钮进入发前确认。');
    }
    case 'remove-item':case 'cancel-plan':
      state.plans=state.plans.filter(x=>x!==plan);state.dirty.delete(id);pending();return toast('已将该演示计划移出待发队列。');
    case 'review-plan':{
      if(state.dirty.has(id))return toast('你刚改过文案或排期，请先点“保存修改”，再进入发前确认。');
      const {alias,post}=plan;
      reviewing=plan;
      $('#confirm-summary').innerHTML=`<strong>计划 ${id} · ${display(alias)}</strong>
        <p>${formatTime(post.schedule)||'立即模拟提交'} · ${deck.pages.length} 张</p><b>${esc(post.title)}</b>
        <p>${esc(post.body)}</p><p>${esc(tagsText(post.tags))}</p>`;
      verify.value='';check();$('#confirm-dialog').showModal();verify.focus();return;
    }
  }
});

function drawAccounts(){
  $('#account-list').innerHTML=state.accounts.map((a,i)=>`<article class="account-row">
    <div class="account-top"><div class="account-name"><span class="avatar">${esc(accountName(a)[0])}</span>${display(a.alias)}</div>
    <span class="pill">${a.identity_verified?'已核验':'待核验'}</span></div>
    <div class="meter"><span style="width:${used(a.alias)*100/3}%"></span></div>
    <div class="muted">已占用 ${used(a.alias)} / 3 篇</div>
    <div class="account-actions"><button class="button secondary" data-account="${i}">${a.identity_verified?'退出演示账号':'模拟核验身份'}</button></div></article>`).join('');
  for(const el of $$('#history-account,#comment-account,#manual-account,.deck-card select,[data-field=account]')){
    const value=el.value;
    el.innerHTML=(['history-account','comment-account'].includes(el.id)?'<option value="">全部账号</option>':'')+options();
    if(value)el.value=value;
  }
}
$('#account-list').onclick=e=>{
  const i=e.target.dataset.account;
  if(i===undefined)return;
  const a=state.accounts[i];
  a.identity_verified=!a.identity_verified;drawAccounts();
  toast(a.identity_verified?'已模拟完成身份核验，该账号现在可以排期发布。':'该演示账号已退出核验，发往此账号的计划将被安全守卫拦截。');
};
$('#account-form').onsubmit=e=>{
  e.preventDefault();
  const f=e.target.elements,alias=f.alias.value.trim();
  if(!/^[a-zA-Z0-9_-]{1,18}$/.test(alias)||accounts(alias))return toast('请填写 1–18 位不重复的英文、数字、短横线或下划线别名。');
  state.accounts.push({alias,label:f.label.value.trim().slice(0,20),identity_verified:false});
  e.target.reset();drawAccounts();toast('演示账号已添加，默认处于待核验状态，请点击下方按钮模拟核验。');
};
const comments=[
  ['notes','小禾','请问“合上书再写”用的纸质本是 A5 还是 B5 呀？想抄作业。','一周读书摘录怎么回看最省力',true],
  ['field','木子','这条河岸线太舒服了，下周末还约傍晚散步吗？想一起走一段。','雨后傍晚去看一次河岸日落',true],
  ['notes','山茶','同感，手写一遍确实比手机截屏记得牢太多。','一周读书摘录怎么回看最省力',false]
].map(([alias,name,text,title,lead])=>({alias,name,text,title,lead,status:'pending'}));
function drawComments(){
  const q=$('#comment-search').value.trim(),alias=$('#comment-account').value,status=$('#comment-status').value;
  $('#comments-badge').hidden=false;
  $('#comments-badge').textContent=comments.filter(c=>c.status==='pending').length;
  $('#comment-list').innerHTML=comments.map((c,i)=>{
    if((alias&&alias!==c.alias)||(status!=='all'&&status!==c.status)||(!c.lead&&$('#comment-leads').checked)||![c.name,c.text,c.title].join(' ').includes(q))return '';
    return `<article class="comment-row"><div class="comment-top"><strong>${c.name} ${c.lead?'· 高意向':''}</strong>
      <select aria-label="处理状态" data-comment="${i}">${Object.entries({pending:'待处理',interested:'有意向',processed:'已处理'}).map(([v,label])=>`<option value="${v}" ${c.status===v?'selected':''}>${label}</option>`).join('')}</select></div>
      <p>${c.text}</p><small class="muted">${display(c.alias)} · ${c.title}</small></article>`;
  }).join('')||'<p class="notice">当前筛选条件下没有匹配的读者评论。</p>';
}
$('#comment-list').onchange=e=>{comments[e.target.dataset.comment].status=e.target.value;drawComments();};
$('.filter-bar').oninput=drawComments;
$('#fetch-comments').onclick=()=>{
  if(comments.length===3)comments.unshift({alias:'field',name:'小满',text:'求一份路线里的三家店名顺序，这周六刚好想去逛逛。',title:'不绕路的午后手冲咖啡散步线',lead:true,status:'pending'});
  $('.filter-bar input').value='';$('#comment-leads').checked=false;$('#comment-status').value='all';$('#comment-account').value='';
  drawComments();toast('已载入全部示例评论，并重置筛选条件。');
};
$('#history-account').onchange=$('#history-state').onchange=historyList;
$('#open-drawer').onclick=()=>$('#drawer').showModal();
$('#html-file').onchange=async e=>{
  const file=e.target.files[0];
  if(!file)return;
  e.target.value='';
  if(file.size>1000000){$('#drawer').close();return toast('文件超过 1 MB，请精简后再导入本页预览。');}
  const template=document.createElement('template');
  template.innerHTML=await file.text();
  const pages=$$('h1,h2,h3,p,li',template.content).map(x=>x.textContent.trim()).filter(Boolean).slice(0,18);
  $('#drawer').close();
  if(!pages.length)return toast('未在文件中提取到标题、段落或列表文字，请换一份静态 HTML 试试。');
  decks.unshift({title:pages[0].slice(0,20),tag:'本页导入',body:pages.join('\n').slice(0,1000),pages,style:0});
  library();setTab('library');toast('已按段落重排为 3:4 卡片（每页展示前 28 字，最多 18 页），点封面即可翻页。');
};
$('#manual-form').onsubmit=e=>{
  e.preventDefault();
  const f=e.target.elements,files=[...f.images.files];
  if(!files.length||files.length>18||files.some(x=>!['image/png','image/jpeg','image/webp'].includes(x.type))){
    $('#drawer').close();return toast('请选择 1 到 18 张 PNG、JPEG 或 WebP 格式的本地图片。');
  }
  const photos=files.map(file=>{
    const img=new Image();img.alt='本页选择的图片';img.setAttribute('src',URL.createObjectURL(file));return img;
  });
  create({photos,pages:photos},f.account.value,f.title.value.trim(),f.body.value.trim(),tagsList(f.tags.value));
  e.target.reset();$('#drawer').close();pending();setTab('pending');
};
$('#copy-prompt').onclick=async()=>{
  try{
    await navigator.clipboard.writeText('请帮我把下面这段素材整理成适合 3:4 图文发布的静态 HTML：每页放一个 h2 或 p 标签，每页控制在 28 字以内，整体不超过 18 页，只输出干净的文字结构，不要脚本或外链。');
    toast('3:4 图文排版指令已复制到剪贴板。');
  }catch{toast('当前浏览器未开启剪贴板写入权限，请允许后再试。');}
};
$('#theme-toggle').onclick=()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
};
window.addEventListener('hashchange',()=>{setView();window.scrollTo(0,0);});
setView();pending();library();drawAccounts();historyList();drawComments();
