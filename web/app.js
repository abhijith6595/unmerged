'use strict';
const $=id=>document.getElementById(id);
const modal=$('modal');
const C=Core;
let state,actor,shared=false,model=false,key='',page='guide',selected,lang='en',timer,editing=false;
function t(en,id){
  if(lang==='id')return id;
  if(lang==='en')return en;
  if(Array.isArray(en))return localRow(en.length===5?24:25).split('~');
  return words[en]?.[localeIndex()]||en;
}
const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const labels=()=>t(['Confirmed','Conditional','Opposed','Separate','Unreviewed'],['Setuju','Bersyarat','Menolak','Terpisah','Belum ditinjau']);
const person=id=>C.person(state,id);
const me=()=>person(actor);
const button=(action,text,cls='',id='')=>`<button type="button" class="${cls}" data-act="${action}" data-id="${id}">${text}</button>`;
const icon=`<svg viewBox="0 0 40 40" width="35" height="35" aria-hidden="true"><rect width="40" height="40" rx="12" fill="#104f44"/><path d="M9 10v10a11 11 0 0 0 22 0V10M16 10v10a4 4 0 0 0 8 0V10" stroke="#cbef95" stroke-width="3.4" fill="none"/></svg>`;
const logo=`<div class="logo">${icon}Unmerged</div>`;
function toast(message){
  $('toast').textContent=message;
  clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',3500);
}
function openForm(title,body,submit,handler){
  modal.innerHTML=`<form><div class="row"><h2>${title}</h2>${button('close','×','close')}</div>${body}
    <div id="error" role="alert"></div>${submit?`<button class="primary">${submit}</button>`:''}</form>`;
  modal.querySelector('form').onsubmit=async event=>{
    event.preventDefault();
    const el=event.submitter;
    if(!handler)return;
    if(el)el.disabled=true;
    try{await handler(new FormData(event.target))}
    catch(e){$('error').textContent=e.message}
    finally{if(el)el.disabled=false}
  };
  modal.showModal();
}
async function api(a){
  const response=await fetch('/api/room',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(a)});
  const result=await response.json();
  if(!response.ok)throw Error(result.error);
  return result;
}
function persist(){
  if(busMode)return;
  try{localStorage.setItem('unmerged-demo-v1',JSON.stringify({state,actor,lang}))}
  catch{toast(t('Storage unavailable. Changes last until reload.','Perubahan hanya berlaku sementara.'))}
}
async function save(a,success){
  if(shared){
    const session=key;
    const result=await api(a);if(session!==key)return;state=result.state;actor=result.actor;
  }else{
    const copy=structuredClone(state);C.apply(copy,actor,a);state=copy;persist();
  }
  if(a.type==='claim'){page='claims';selected=a.id||state.seq}
  if(a.type==='proposal')page='proposals';
  modal.close();editing=false;render();if(success)toast(success);
}
function chart(v,small=false){
  const counts=C.tally(state,v),n=C.voters(state,v).length;
  const bars=C.statuses.map(k=>`<i class="${k}" style="width:${100*counts[k]/n}%"></i>`).join('');
  const legend=C.statuses.map((k,i)=>small&&!counts[k]?'':`<span><b class="dot ${k}"></b>${counts[k]} ${labels()[i]}</span>`).join('');
  return `<div class="bar" aria-hidden="true">${bars}</div><div class="legend">${legend}</div>`;
}
function source(p){
  return `<div class="source"><div class="by"><span class="avatar">${esc(person(p.owner).name[0])}</span>${esc(person(p.owner).name)}
    <small>#${p.id} · ${languageNames[p.lang]}</small></div><p lang="${p.lang}">${esc(p.text)}</p>${busGloss(p)}
    ${!shared&&!busMode&&lang==='en'&&p.id===1?'<small>English · I support a plastic bag ban only if small vendors can afford alternatives.</small>':''}
    ${p.link?`<a target="_blank" rel="noreferrer" href="${esc(p.link)}">${t('Submitted source','Sumber kiriman')} ↗</a>`:''}</div>`;
}
function reviewList(v){
  return C.voters(state,v).map(id=>{
    const r=v.reviews[id],status=r?.status||'pending';
    return `<article class="entry"><strong class="tag"><b class="dot ${status}"></b>${labels()[C.statuses.indexOf(status)]}</strong>
      ${C.sources(state,v).filter(p=>p.owner===id).map(source).join('')}
      ${r?.note?`<blockquote>${esc(r.note)}</blockquote>`:''}</article>`;
  }).join('');
}
function myReview(c,v){
  const mine=C.sources(state,v).filter(p=>p.owner===actor),r=v.reviews[actor];
  if(!mine.length)return `<p>${t('Only authors of the linked proposals can review this statement.','Hanya penulis usulan terkait yang dapat meninjau pernyataan ini.')}</p>`;
  const actions=t(['I agree','Only if…','I disagree','Keep mine separate'],['Saya setuju','Hanya jika…','Saya menolak','Pisahkan usulan saya']);
  return `<div class="mine"><div class="row"><strong>${t('Your review','Tinjauan Anda')}</strong><small>${esc(me().name)}</small></div>
    ${mine.map(p=>`<p lang="${p.lang}">“${esc(p.text)}”</p>${busGloss(p)}${!shared&&!busMode&&lang==='en'&&p.id===1?'<p class="hint">I support a plastic bag ban only if small vendors can afford alternatives.</p>':''}`).join('')}
    ${r&&!editing?`<strong><b class="dot ${r.status}"></b>${labels()[C.statuses.indexOf(r.status)]}</strong>
    ${r.note?`<blockquote>${esc(r.note)}</blockquote>`:''}
    <div class="actions">${button('editReview',t('Change review','Ubah tinjauan'))}${button('withdraw',t('Withdraw','Tarik'),'plain',c.versions.length)}</div>`:
    `<form id="review"><div class="options">${actions.map((a,i)=>`<label><input required type="radio" name="status" value="${C.statuses[i]}" ${r?.status===C.statuses[i]?'checked':''}>${a}</label>`).join('')}</div>
    <label>${t('Condition or correction','Syarat atau koreksi')}<textarea maxlength="400" name="note" rows="2" placeholder="${t('Required for conditional support','Wajib untuk dukungan bersyarat')}">${esc(r?.note||'')}</textarea></label>
    <p class="hint">${t('Your response and note are visible to the group.','Tanggapan dan catatan Anda dapat dilihat oleh grup.')}</p>
    <button class="primary">${t('Save review','Simpan tinjauan')}</button> ${r?button('cancel',t('Cancel','Batal'),'plain'):''}</form>`}
    </div>`;
}
function detail(c){
  const v=C.current(c);
  return `<section class="panel detail">
    <div class="row"><div class="eyebrow">${t('Statement','Pernyataan')} 0${state.claims.indexOf(c)+1} &nbsp; / &nbsp; V${c.versions.length}</div>
    <div>${button('history',t('History','Riwayat'),'plain')}${me().admin?button('revise',t('Revise','Revisi'),'light'):''}</div></div>
    <h2>${esc(v.text)}</h2>${busMode&&c.id===7&&c.versions.length===1&&lang!=='en'?`<p>${busSummary()}</p>`:''}${chart(v)}${myReview(c,v)}
    <details><summary>${t('Which phrases deserve a second look?','Frasa mana yang perlu diperiksa?')}</summary>
    ${C.sources(state,v).filter(p=>C.cues(p.text,v.text).length).map(p=>`<div class="entry"><strong>#${p.id} · ${esc(person(p.owner).name)}</strong>${cueList(p.text,v.text)}</div>`).join('')||cueList('',v.text)}</details>
    <h3>${t('Linked proposals','Usulan terkait')} · ${v.ids.length}</h3>${reviewList(v)}</section>`;
}
function workspace(){
  if(!state.claims.length)return `<section class="panel"><h2>${t('No statements yet','Belum ada pernyataan')}</h2>${t('Add proposals first. A facilitator can group them into a statement.','Tambahkan usulan. Fasilitator dapat mengelompokkannya.')}</section>`;
  const c=state.claims.find(c=>c.id===selected)||state.claims[0];selected=c.id;
  return `<div class="workspace"><div class="list">${state.claims.map((item,i)=>{
    const v=C.current(item),n=C.voters(state,v).length;
    return button('select',`<div class="row"><div class="eyebrow">0${i+1} &nbsp; / &nbsp; V${item.versions.length}</div><small>${n-C.tally(state,v).pending}/${n} ${t('reviewed','ditinjau')}</small></div>
    <h3>${esc(v.text)}</h3>${chart(v,true)}`,'panel card '+(item===c?'active':''),item.id)
  }).join('')}</div>${detail(c)}</div>`;
}
function proposals(){
  return `${audit()}<p>${t('One proposal can appear under several topics. Keywords suggest topics. Only authors can confirm support.','Satu usulan bisa muncul di beberapa topik berdasarkan kata kunci. Hanya penulis yang dapat mengonfirmasi dukungan.')}</p><div class="groups">${C.topics.map((topic,i)=>{
    const items=state.proposals.filter(p=>C.matches(p.text).includes(i));
    if(!items.length)return '';
    return `<section class="panel"><div class="row"><h3>${localeIndex()<0?topic[lang==='id'?1:0]:localRow(26).split('~')[i]} · ${items.length}</h3>${me().admin?button('group',t('Draft statement','Buat pernyataan'),'light',i):''}</div>${items.map(source).join('')}</section>`;
  }).join('')}</div>`;
}
function audit(){
  const missing=C.uncovered(state);
  if(!state.proposals.length)return '';
  return `<section class="audit"><strong>${t('Are any proposals missing?','Adakah usulan yang terlewat?')}</strong>
    ${missing.length} / ${state.proposals.length} ${t('outside all current statements.','di luar semua pernyataan terkini.')}
    ${missing.length?`<details><summary>${t('Check missing proposals','Lihat usulan yang terlewat')}</summary>${missing.map(source).join('')}
    ${me().admin?button('missing',t('Draft from these proposals','Susun dari usulan ini'),'light'):''}</details>`:''}
    <div class="hint">${t('A link means the author was included for review. It does not mean agreement.','Tautan berarti penulis dilibatkan untuk meninjau. Ini tidak berarti persetujuan.')}</div></section>`;
}
function report(){
  return `${audit()}<p>${t('One response per linked author per statement. Silence is never counted as support. Downloads omit names, notes and proposal text.','Satu tanggapan per penulis terkait per pernyataan. Diam bukan persetujuan. Unduhan tanpa nama, catatan, dan teks usulan.')}</p>
    <div class="groups">${state.claims.map(c=>{
      const v=C.current(c);
      return `<section class="panel"><small>V${c.versions.length} · ${C.voters(state,v).length} ${t('authors','penulis')}</small><h3>${esc(v.text)}</h3>${chart(v)}
      <details><summary>${t('View responses and sources','Lihat tanggapan dan sumber')}</summary>${reviewList(v)}</details></section>`;
    }).join('')}</div>`;
}
function render(){
  document.documentElement.lang=lang;
  if(page==='guide'&&!shared)return tour();
  const tabs=[['claims',t('Statements','Pernyataan')],['proposals',t('Proposals','Usulan')],['report',t('Report','Laporan')]];
  const title=busMode?busLabel():t('Market waste','Sampah pasar');
  const pending=state.claims.filter(c=>C.voters(state,C.current(c)).includes(actor)&&!C.current(c).reviews[actor]).length;
  $('app').innerHTML=`<header><div class="wrap row">${logo}<div class="actions">
    ${!shared?button('guide',t('← Guided cases','← Panduan kasus'),'light'):''}
    ${picker()}
    ${shared?`<span>${esc(me().name)}</span>${button('refresh','↻ '+t('Refresh','Muat ulang'))}${button('logout',t('Exit','Keluar'))}`:
    `<select id="identity" aria-label="Demo participant">${state.people.map(p=>`<option value="${p.id}" ${p.id===actor?'selected':''}>${esc(p.name)}${p.admin?' · '+t('Facilitator','Fasilitator'):''}</option>`).join('')}</select>`}</div></div></header>
    <main class="wrap"><section class="hero">
      <div class="eyebrow">● &nbsp; ${shared?t('Private workspace','Ruang privat'):t('Interactive demo · Fictional data','Demo interaktif · Data fiktif')}</div>
      <h1>${shared?t('Community consultation','Konsultasi warga'):title}</h1>
      <div class="stats">${state.proposals.length} ${t('proposals','usulan')} &nbsp; / &nbsp; ${new Set(state.proposals.map(p=>p.lang)).size} ${t('languages','bahasa')} &nbsp; / &nbsp; ${pending} ${t('awaiting your review','menunggu tinjauan Anda')}</div>
      <svg viewBox="0 0 440 205" aria-hidden="true">${Array.from({length:30},(_,i)=>`<path d="M${i*7} 230 C 95 ${195-i*8} 230 ${290-i*12} 275 ${110-i*5} S 410 ${-10+i*9} 480 ${15+i*7}" fill="none" stroke="${i%5===0?'#d8ff99':'#78c4a8'}" stroke-width="1.2"/>`).join('')}</svg></section>
      ${!shared&&!busMode&&page==='claims'?`<div class="intro">${t('Does “only if” mean “yes”? Compare Ayu’s proposal with the statement. Try Revise to see how a change affects everyone’s review.','Apakah “hanya jika” berarti “ya”? Bandingkan usulan Ayu dengan pernyataan. Coba Revisi untuk melihat dampaknya.')}</div>`:''}
    <div class="row tools"><nav>${tabs.map(([id,label])=>button('tab',label,page===id?'chosen':'',id)).join('')}</nav>
      <div class="actions">${page==='report'?button('download','↓ JSON','primary')+button('print',t('Print','Cetak')):button('add',t('+ Proposal','+ Usulan'),me().admin?'':'primary')+(me().admin?button('new',t('+ Statement','+ Pernyataan'),'primary'):'')}</div></div>
      ${page==='claims'?workspace():page==='proposals'?proposals():report()}
      <footer class="row"><span>${busMode?t('Scripted examples. Your practice answers clear on reload.','Contoh simulasi. Jawaban latihan hilang saat halaman dimuat ulang.'):shared?t('Visible to everyone in this room.','Terlihat oleh semua anggota.'):t('Stored in this browser only. Switch participants above to try a review.','Hanya tersimpan di peramban ini. Ganti peserta di atas untuk mencoba.')}</span>${shared?'':button('reset',t('Reset demo','Atur ulang'),'plain')}</footer></main>`;
  if($('identity'))$('identity').onchange=e=>{actor=+e.target.value;editing=false;persist();render()};
  if($('review'))$('review').onsubmit=async e=>{
    e.preventDefault();const data=new FormData(e.target);
    const c=state.claims.find(x=>x.id===selected);
    try{await save({type:'review',id:selected,version:c.versions.length,status:data.get('status'),note:data.get('note')},t('Review saved','Tinjauan disimpan'))}
    catch(err){toast(data.get('status')==='conditional'&&!data.get('note').trim()?t('Please add your condition.','Tambahkan syarat Anda.'):err.message)}
  };
}
function addProposal(link=''){
  openForm(t('Add proposal','Tambah usulan'),`
    <label>${t('Original language','Bahasa asli')}<select name="lang">${languageOptions()}</select></label>
    <label>${t('Your own proposal','Usulan Anda')}<textarea required maxlength="1200" name="text" rows="5"></textarea></label>
    <label>${t('Source URL (optional, HTTPS)','URL sumber (opsional, HTTPS)')}<input type="url" maxlength="1000" name="link" value="${esc(link)}"></label>
    <p>${t('Submit only your own words. Everyone in the room can read them. Source links are unverified.','Kirim hanya tulisan sendiri. Semua anggota dapat membacanya. Tautan belum diverifikasi.')}</p>`,
    t('Add proposal','Tambah usulan'),d=>save({type:'proposal',...Object.fromEntries(d)},t('Proposal added','Usulan ditambahkan')));
}
function draft(c,group){
  if(!state.proposals.length)return addProposal();
  const v=c&&C.current(c);
  const picked=v?.ids||(group===-1?C.uncovered(state):state.proposals.filter(p=>C.matches(p.text).includes(group))).map(p=>p.id);
  openForm(c?t('Revise statement','Revisi pernyataan'):t('New statement','Pernyataan baru'),`
    <p>${t('Only linked authors can respond. A new version starts with no endorsements.','Hanya penulis terkait yang dapat menanggapi. Versi baru dimulai tanpa dukungan.')}</p>
    ${!shared&&!busMode&&c?.id===9&&c.versions.length===1?button('example',t('Try Ayu’s condition','Coba syarat Ayu'),'light'):''}
    <div class="checks">${state.proposals.map(p=>`<label><input type="checkbox" name="ids" value="${p.id}" ${picked.includes(p.id)?'checked':''}> <span>#${p.id} · ${esc(person(p.owner).name)} — ${esc(p.text)}</span></label>`).join('')}</div>
    ${model?button('suggest',t('Draft with local AI','Buat dengan AI lokal'),'light'):''}
    <label>${t('Exact wording','Teks pernyataan')}<textarea required maxlength="600" id="wording" rows="4" name="text">${esc(v?.text||'')}</textarea></label>`,
    t('Send for review','Kirim untuk ditinjau'),d=>save({type:'claim',id:c?.id,version:c?.versions.length,text:d.get('text'),ids:d.getAll('ids').map(Number)},t('Ready for review','Siap ditinjau')));
}
function login(){
  $('app').innerHTML=`<main class="panel signin">${logo}<h2>Private room · Ruang privat</h2><form id="login"><label>Access key / Kunci akses<input name="key" type="password" required autocomplete="off"></label><button class="primary">Enter / Masuk</button></form></main>`;
  $('login').onsubmit=async e=>{
    e.preventDefault();key=new FormData(e.target).get('key').trim();
    try{await save({type:'read'});checkImport()}catch(err){toast(err.message)}
  };
}
function checkImport(){
  const params=new URLSearchParams(location.hash.slice(1));
  if(params.has('wiki')){
    const link=params.get('wiki');
    location.hash='';
    if(page==='guide'){page='proposals';render()}
    addProposal(link);
  }
}
document.addEventListener('change',e=>{
  if(e.target.id!=='languagePicker'||!Object.hasOwn(languageNames,e.target.value))return;
  const fields=['storyForm','review'].map(id=>$(id)).find(Boolean);
  const status=fields?.elements.status.value,note=fields?.elements.note.value;
  lang=e.target.value;
  if(!shared)persist();
  render();
  const fresh=$('storyForm')||$('review');
  if(fields&&fresh){
    if(status)fresh.elements.status.value=status;
    fresh.elements.note.value=note;
    fresh.onchange?.();
  }
  $('languagePicker').focus({preventScroll:true});
});
document.addEventListener('click',async e=>{
  const b=e.target.closest('button[data-act]');if(!b)return;
  const {act,id}=b.dataset;
  const c=state?.claims.find(x=>x.id===selected);
  try{
    if(!shared&&page==='guide'&&storyAction(act,id))return;
    switch(act){
      case 'workspace':leaveBus();page='claims';editing=false;render();window.scrollTo(0,0);return;
      case 'guide':leaveBus();page='guide';render();window.scrollTo(0,0);return;
      case 'close':return modal.close();
      case 'tab':page=id;editing=false;break;
      case 'select':selected=+id;editing=false;render();if(innerWidth<=760)document.querySelector('.detail').scrollIntoView();return;
      case 'editReview':editing=true;break;
      case 'cancel':editing=false;break;
      case 'withdraw':
        if(confirm(t('Withdraw this review?','Tarik tinjauan ini?')))await save({type:'withdraw',id:selected,version:+id},t('Review withdrawn','Tinjauan ditarik'));
        return;
      case 'busRoom':openBusRoom();return;
      case 'add':return addProposal();
      case 'new':return draft();
      case 'missing':return draft(null,-1);
      case 'group':return draft(null,+id);
      case 'revise':return draft(c);
      case 'history':
        return openForm(t('Version history','Riwayat versi'),c.versions.map((v,i)=>`<section>
        <small>V${i+1} · ${new Date(v.time).toLocaleString(lang)} · ${esc(person(v.editor).name)}</small>
        <h3>${esc(v.text)}</h3>${chart(v)}
        ${v.reviews[actor]?button('withdraw',t('Withdraw my review','Tarik tinjauan saya'),'light',i+1):''}
        <details><summary>${t('Sources and reviews','Sumber dan tinjauan')}</summary>${reviewList(v)}</details></section>`).join(''));
      case 'example':$('wording').value=t('Ban single-use plastic bags once small vendors can afford alternatives.','Larang kantong plastik sekali pakai setelah pedagang kecil mampu membeli alternatifnya.');return;
      case 'suggest':{
        const area=$('wording');b.disabled=true;
        try{
          const ids=new FormData(b.form).getAll('ids').map(Number);
          const result=await api({type:'suggest',ids,lang});
          if(area.isConnected)area.value=result.text;
        }finally{b.disabled=false}
        return;
      }
      case 'refresh':return await save({type:'read'});
      case 'logout':key='';state=null;actor=null;selected=null;page='claims';modal.innerHTML='';login();return;
      case 'reset':
        if(!confirm(t('Erase all local demo changes?','Hapus semua perubahan demo?')))return;
        if(busMode){busSession=null;openBusRoom();return}
        state=C.seed();actor=1;page='claims';selected=null;editing=false;persist();break;
      case 'print':return window.print();
      case 'download':{
        const a=document.createElement('a');
        a.href=URL.createObjectURL(new Blob([JSON.stringify(C.report(state),null,2)],{type:'application/json'}));
        a.download='unmerged-report.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);return;
      }
    }
    render();
  }catch(err){toast(err.message)}
});
async function start(){
  if(document.documentElement.dataset.mode==='shared'){
    shared=true;
    try{
      const info=await (await fetch('./api/info',{cache:'no-store'})).json();
      model=!!info.model;
    }catch{/* Keep the private room locked even if the server is unavailable. */}
  }
  if(shared){page='claims';return login()}
  try{
    const saved=JSON.parse(localStorage.getItem('unmerged-demo-v1'));
    if(saved){state=saved.state;actor=saved.actor;lang=Object.hasOwn(languageNames,saved.lang)?saved.lang:'en';render();checkImport();return}
  }catch{/* Use a fresh demo if browser storage is unavailable. */}
  state=C.seed();actor=1;lang='en';render();checkImport();
}
start();
