'use strict';
// Shared, deterministic rules. The server always resolves identity outside the request body.
const Core = (() => {
  const topics = [
    ['Plastic bags','Kantong plastik',/plastik|plastic|പ്ലാസ്റ്റിക്|प्लास्टिक|kantong|bags?\b/i],
    ['Refill stations','Stasiun isi ulang',/refill|isi ulang|water station/i],
    ['Packaging returns','Pengembalian kemasan',/return|collect|take back|kemasan|packaging|kembalikan|produsen/i],
    ['Food waste','Sisa makanan',/food|compost|makanan|kompos|organic|organik/i],
    ['Transport','Transportasi',/\bbus\b|ബസ്|बस|transport|traffic|sepeda|bike|angkutan/i],
    ['Voice and privacy','Suara dan privasi',/voice|recording|pesan suara|rekaman|ശബ്ദം|आवाज़|privasi|privacy/i],
    ['Other','Lainnya',/.*/s]
  ];
  const statuses = ['yes','conditional','no','separate','pending'];
  function matches(text){
    const hits=topics.map((topic,index)=>topic[2].test(text)?index:-1).filter(i=>i>=0&&i<topics.length-1);
    return hits.length?hits:[topics.length-1];
  }
  const topic = text => matches(text)[0];
  function uncovered(s){
    const used=new Set(s.claims.flatMap(c=>current(c).ids));
    return s.proposals.filter(p=>!used.has(p.id));
  }
  const dictionary=[
    ['Condition','Syarat',/എങ്കിൽ മാത്രം|തന്നെയെങ്കിൽ|तभी|अगर|यदि|\b(yéning|yen|only if|as long as|provided that|provided|hanya jika|asalkan|asal|kalau|once|enkil mathram)\b/i],
    ['Restriction','Larangan',/അരുത്|രുത്|मत |न करें|\b(sampunang|cheyyaruthu|do not|don['’]t|never|without|jangan|tanpa|maattaruthu|mattaruthu|venda)\b/i],
    ['Additional service','Layanan tambahan',/കൂടി|एक और|दूसरी|\b(malih asiki|another|add|additional|extra|second|tambah|tambahkan|tambahan|koodi|koode)\b/i],
    ['Alternative','Alternatif',/\b(instead of|rather than|daripada|alih-alih|pakaram)\b/i]
  ];
  function cues(original,draft){
    return dictionary.flatMap(([en,id,pattern])=>{
      const match=original.match(pattern);
      return match?[{en,id,phrase:match[0],found:pattern.test(draft)}]:[];
    });
  }
  function clean(value,max=600,min=1) {
    if(typeof value!=='string'||value.trim().length<min||value.trim().length>max)
      throw Error('Invalid text length / Panjang teks tidak valid (max '+max+')');
    return value.trim();
  }
  function empty(){return {seq:0,people:[],proposals:[],claims:[]}}
  function person(s,id){return s.people.find(p=>p.id===id)}
  function current(c){return c.versions.at(-1)}
  function sources(s,v){return s.proposals.filter(p=>v.ids.includes(p.id))}
  function voters(s,v){return [...new Set(sources(s,v).map(p=>p.owner))]}
  function tally(s,v){
    const counts=Object.fromEntries(statuses.map(k=>[k,0]));
    for(const id of voters(s,v)) counts[v.reviews[id]?.status||'pending']++;
    return counts;
  }
  function apply(s,actor,a){
    const user=person(s,actor);
    if(!user) throw Error('Unknown user');
    const time=new Date().toISOString();
    if(a.type==='proposal'){
      const text=clean(a.text,1200);
      if(!['en','id','ml-Latn','ml','hi','ban'].includes(a.lang)) throw Error('Language');
      let link='';
      if(a.link){
        const url=new URL(clean(a.link,1000));
        if(url.protocol!=='https:'||url.username||url.password) throw Error('Use HTTPS');
        link=url.href;
      }
      s.proposals.push({id:++s.seq,text,link,lang:a.lang,owner:actor,time});
      return;
    }
    const c=s.claims.find(x=>x.id===a.id);
    if(a.type==='claim'){
      if(!user.admin) throw Error('Facilitator only');
      const text=clean(a.text);
      const ids=[...new Set(a.ids)];
      if(!ids.length||ids.some(id=>!s.proposals.some(p=>p.id===id))) throw Error('Select sources / Pilih sumber');
      const v={text,ids,reviews:{},time,editor:actor};
      if(a.id!=null){
        if(!c||c.versions.length!==a.version) throw Error('Refresh before editing');
        if(current(c).text===text&&String(current(c).ids)===String(ids)) throw Error('No changes / Tidak ada perubahan');
        c.versions.push(v);
      } else s.claims.push({id:++s.seq,versions:[v]});
      return;
    }
    if(!c) throw Error('Unknown statement');
    const v=c.versions[a.version-1];
    if(!v||!voters(s,v).includes(actor)) throw Error('Source authors only');
    if(a.type==='withdraw'){
      if(!v.reviews[actor]) throw Error('No review');
      delete v.reviews[actor];
    } else if(a.type==='review'){
      if(current(c)!==v) throw Error('Statement changed. Refresh to review.');
      if(!statuses.slice(0,4).includes(a.status)) throw Error('Invalid status');
      const note=clean(a.note??'',400,a.status==='conditional'?1:0);
      v.reviews[actor]={status:a.status,note,time};
    } else throw Error('Unknown action');
  }
  function seed(){
    const s=empty();
    const rows=[
      ['Ayu','id','Saya mendukung larangan kantong plastik hanya jika pedagang kecil mampu membeli alternatifnya.'],
      ['Ben','en','Ban single-use plastic bags at the market immediately.'],
      ['Citra','id','Produsen harus mengambil kembali kemasan mereka.'],
      ['Devi','en','Offer discounts for reusable bags instead of banning plastic.'],
      ['Eka','id','Sediakan stasiun isi ulang air di pasar.'],
      ['Finn','en','Install a free water refill station near the market entrance.'],
      ['Gita','id','Sediakan tempat pengembalian kemasan untuk produsen.'],
      ['Hana','en','I can support a refill station if the water is free.']
    ];
    rows.forEach(([name,lang,text],i)=>{
      s.people.push({name,id:i+1,admin:i===0});
      apply(s,i+1,{type:'proposal',text,lang});
    });
    function claim(text,ids,reviews){
      apply(s,1,{type:'claim',text,ids});
      for(const [who,status,note] of reviews) apply(s,who,{type:'review',id:s.seq,version:1,status,note});
    }
    claim('Ban single-use plastic bags at the market immediately.',[1,2,3,4,5],[
      [1,'conditional','Only when small vendors can afford alternatives.'],[2,'yes']]);
    claim('Provide a free water refill station at the market.',[5,6,8],[[5,'yes'],[6,'yes']]);
    claim('Ask manufacturers to collect their used packaging.',[3,7],[[3,'yes'],[7,'separate','My proposal needs a collection point.']]);
    return s;
  }
  function report(s){
    return {unlinkedSourceIds:uncovered(s).map(p=>p.id),generated:new Date().toISOString(),statements:s.claims.map(c=>{
      const v=current(c);
      return {id:c.id,version:c.versions.length,text:v.text,sourceIds:v.ids,authors:voters(s,v).length,counts:tally(s,v)};
    })};
  }
  return {cues,empty,seed,apply,current,person,sources,voters,tally,report,topic,matches,uncovered,topics,statuses,clean};
})();
if(typeof module!=='undefined') module.exports=Core;
