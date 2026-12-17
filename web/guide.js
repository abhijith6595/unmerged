'use strict';
// Guided examples live in memory, separately from the editable consultation.
let storyIndex=0;
const sessions=new Map();
function storyState(){
  if(!sessions.has(storyIndex))sessions.set(storyIndex,Stories.create(storyIndex));
  return sessions.get(storyIndex);
}
function tour(){
  const story=Stories.cases[storyIndex],s=storyState();
  const pick=pair=>{
    if(localeIndex()<0)return pair[lang==='id'?1:0];
    const topic=Stories.cases.findIndex(item=>item.name===pair);
    if(topic>=0)return localRow(topic*8);
    const field=['name','title','context','issue','question','translation'].findIndex(k=>story[k]===pair);
    if(field<0)return pair[0];
    const value=localRow(storyIndex*8+field);
    return field===5?value.split('~'):value;
  };
  const c=s.claims[0],v=C.current(c),version=c.versions.length,r=v.reviews[1];
  const translation=pick(story.translation);
  const choices=t(['Yes, that matches','Only if…','No, I disagree','Keep my idea separate'],['Ya, sesuai','Hanya jika…','Saya tidak setuju','Pisahkan usulan saya']);
  const tag=status=>`<span><b class="dot ${status}"></b>${labels()[C.statuses.indexOf(status)]}</span>`;
  function counts(ver){
    const tally=C.tally(s,ver);
    return C.statuses.map(k=>`<div><strong>${tally[k]}</strong>${tag(k)}</div>`).join('');
  }
  const previous=c.versions[0];
  const action=r?version===1?t('See a revised draft →','Lihat revisi →'):t('Next case →','Kasus berikut →'):t('Record my review →','Simpan tinjauan →');
  $('app').innerHTML=`
  <header><div class="wrap row">${logo}<div class="actions">
    ${picker()}
    ${button('workspace',t('Open workspace ↗','Buka ruang kerja ↗'),'light')}</div></div></header>
  <main class="wrap tour">
    <div class="row casebar"><div class="eyebrow">${t('Try a case · Fictional','Coba kasus · Fiktif')}</div>
    <nav>${Stories.cases.map((item,i)=>button('story','0'+(i+1)+' &nbsp;'+pick(item.name),i===storyIndex?'chosen':'',i)).join('')}</nav></div>
    <div class="multi">${button('busRoom',busLabel()+' →','light')}</div>
    <section class="storyHead"><div class="eyebrow">${pick(story.place)} &nbsp; / &nbsp; ${t('Case','Kasus')} 0${storyIndex+1}</div>
      <h1 tabindex="-1" id="story-title">${pick(story.title)}</h1><p>${pick(story.context)} ${t('Check whether the draft captures what you meant.','Periksa apakah draf sesuai dengan maksud Anda.')}</p></section>
    <div class="pair">
      <section class="panel quote">
        <div class="eyebrow">${t('What you said','Ucapan Anda')} · ${story.speaker}</div>
        <p class="spoken" lang="${story.code}">“${story.quote[0]}<mark>${story.quote[1]}</mark>”</p>
        <small>${story.locale}</small>
        ${lang===story.code?'':`<div class="translated"><small>${t('In English · Sample translation','Dalam bahasa Indonesia · Contoh terjemahan')}</small><p>${translation[0]}<strong>${translation[1]}</strong></p></div>`}
        <div class="lab">${button('tryText',t('Try your own wording ↗','Coba kata-kata Anda ↗'),'light')}</div>
      </section>
      <section class="panel prompt" tabindex="-1" id="decision">
        <div class="eyebrow">${version===1?t('Simulated AI draft','Simulasi draf AI'):t('Revised draft','Draf revisi')} · V${version}</div>
        <p class="spoken" lang="en">“${esc(v.text)}”</p>
        ${lang!=='en'?`<p>${lang==='id'?story.gloss[version-1]:localRow(storyIndex*8+5+version)}</p>`:''}
        ${version===2?`<p class="previous">${t('Replaces','Menggantikan')} <s lang="en">${esc(previous.text)}</s></p>`:''}
        ${!r?`<form id="storyForm"><fieldset><legend>${t('Does this represent you?','Apakah ini mewakili Anda?')}</legend>
          <div class="options">${choices.map((label,i)=>`<label><input required type="radio" name="status" value="${C.statuses[i]}">${label}</label>`).join('')}</div>
          <label id="condition" hidden>${t('What would need to change?','Apa yang perlu diubah?')}<textarea maxlength="400" rows="2" name="note"></textarea></label>
          <button class="primary">${action}</button></fieldset></form>`:
          `<div class="answer">${tag(r.status)} · ${story.speaker}${r.note?`<p>${esc(r.note)}</p>`:''}</div>
          <div class="actions">${button('advance',action,'primary')}${button('undoStory',t('Withdraw','Tarik'),'plain')}</div>`}
      </section>
    </div>
    <section class="panel impact" id="impact" tabindex="-1">
      <div class="row"><h3>${t('What the council sees','Yang dilihat dewan')} · V${version}</h3><small>${t('4 contributors · Only explicit answers count','4 peserta · Hanya jawaban langsung yang dihitung')}</small></div>
      <div class="totals" aria-live="polite">${counts(v)}</div>
      ${version===2?`<p class="insight">${t('The wording changed. All four people must decide again. No one’s previous answer carries over.','Teks berubah. Keempat peserta harus menjawab lagi. Jawaban sebelumnya tidak dibawa ke versi baru.')}</p>
        <details><summary>${t('Compare with the first draft','Bandingkan dengan draf pertama')}</summary><p>${esc(previous.text)}</p><div class="totals">${counts(previous)}</div>
        ${previous.reviews[1]?button('undoOld',t('Withdraw my V1 review','Tarik tinjauan V1 saya'),'light'):''}</details>`:
        r?`<p class="insight"><strong>${t('What changed in the summary?','Apa yang berubah dalam ringkasan?')}</strong> ${pick(story.issue)}</p>`:
        `<p class="hint">${t('You haven’t answered yet. You count as unreviewed, even if the summary sounds close.','Anda belum menjawab. Status Anda belum ditinjau meskipun ringkasannya terdengar mirip.')}</p>`}
      ${version===2&&r?`<p><strong>${t('Still worth asking','Pertanyaan berikutnya')}</strong> &nbsp;${pick(story.question)}</p>`:''}
      <details><summary>${t('Read the four original proposals and reviews','Baca empat usulan asli dan tinjauannya')}</summary>
      ${s.proposals.map((p,i)=>`<div class="entry"><div class="row"><strong>${s.people[i].name}</strong>${tag(v.reviews[p.owner]?.status||'pending')}</div><p lang="${p.lang}">${esc(p.text)}</p>
      ${i&&lang==='id'?`<p>${story.others[i-1][2]}</p>`:''}${v.reviews[p.owner]?.note?`<blockquote>${esc(v.reviews[p.owner].note)}</blockquote>`:''}</div>`).join('')}</details>
    </section>
    <section class="note"><div class="eyebrow">${t('Why I built Unmerged','Mengapa saya membuat Unmerged')} · Abhijith K</div>
      <p>${t('In Kerala, a single message can move between Malayalam and English. In the bus example, “koodi” makes all the difference. I want the person who wrote that message to have the last word on what it means.','Di Kerala, satu pesan bisa mencampur bahasa Malayalam dan Inggris. Dalam contoh bus, kata “koodi” mengubah maknanya. Saya ingin penulis pesan yang menentukan arti pesannya sendiri.')}</p>
      ${button('workspace',t('Explore the editable market consultation →','Jelajahi konsultasi pasar →'),'primary')}
    </section>
    <footer class="row"><span>${t('Scripted examples. Your practice answers clear on reload.','Contoh simulasi. Jawaban latihan hilang saat halaman dimuat ulang.')}</span>${button('resetStory',t('Restart this case','Ulangi kasus'),'plain')}</footer>
  </main>`;
  const form=$('storyForm');
  if(!r&&form){
    form.onchange=()=>{
      const condition=form.elements.status.value==='conditional';
      $('condition').hidden=!condition;
      form.elements.note.required=condition;
    };
    form.onsubmit=e=>{
      e.preventDefault();
      const answer=new FormData(form).get('status');
      const note=answer==='conditional'?form.elements.note.value.trim():'';
      if(answer==='conditional'&&!note){toast(t('Add your condition.','Tambahkan syarat.'));return}
      Stories.act(s,storyIndex,answer,note);
      tour();$('decision').focus();
    };
  }
}
function storyAction(act,id){
  const s=storyState();
  switch(act){
    case 'tryText':tryText();return true;
    case 'story':storyIndex=Number(id);break;
    case 'advance':
      if(s.claims[0].versions.length===1)Stories.act(s,storyIndex,'revise');
      else storyIndex=(storyIndex+1)%Stories.cases.length;
      break;
    case 'undoStory':Stories.act(s,storyIndex,'withdraw');break;
    case 'undoOld':C.apply(s,1,{type:'withdraw',id:5,version:1});break;
    case 'resetStory':sessions.delete(storyIndex);break;
    default:return false;
  }
  tour();$('story-title').focus();return true;
}

// A reading aid. The presence or absence of a cue never changes a review.
function cueList(original,draft){
  const hits=C.cues(original,draft);
  return (hits.length?hits.map(hit=>`<div class="cue"><strong><mark>${esc(hit.phrase)}</mark> · ${t(hit.en,hit.id)}</strong>
    <p>${hit.found?t('The draft has a related phrase. Check that it means the same thing.','Draf memuat frasa terkait. Periksa apakah artinya sama.'):t('No matching cue in the draft. Check with the author.','Tidak ada penanda serupa dalam draf. Tanyakan kepada penulis.')}</p></div>`).join(''):
    `<p>${t('No listed phrases found. The author still needs to check the summary.','Tidak ada frasa dalam daftar yang ditemukan. Penulis tetap perlu memeriksa ringkasan.')}</p>`)+
    `<small>${t('Local phrase list only. This cannot determine intent or permission.','Hanya daftar frasa lokal. Alat ini tidak dapat menentukan maksud atau izin.')}</small>`;
}
function tryText(){
  const item=Stories.cases[storyIndex];
  openForm(t('Check your own example','Periksa contoh Anda'),`
    <p>${t('Try removing “only if” or “jangan”. Use fictional text. Nothing here is sent or saved.','Coba hapus “hanya jika” atau “jangan”. Gunakan teks fiktif. Isian tidak dikirim atau disimpan.')}</p>
    <label>${t('Original words','Teks asli')}<textarea id="original" maxlength="1200" rows="3">${item.quote.join('')}</textarea></label>
    <label>${t('Proposed summary','Usulan ringkasan')}<textarea id="summaryText" maxlength="600" rows="3">${item.before}</textarea></label>
    <div id="cueResult" aria-live="polite"></div>`,null,null);
  const original=$('original'),draft=$('summaryText');
  const update=()=>{$('cueResult').innerHTML=cueList(original.value,draft.value)};
  original.oninput=update;draft.oninput=update;update();
}
