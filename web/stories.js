'use strict';
// Fictional scripts. Claims keep their exact English wording. Translations are reading aids.
const Stories = (() => {
  const cases=[
    {
      name:['Last bus','Bus terakhir'],place:['Thrissur, Kerala','Thrissur, Kerala'],
      title:['Would you give up the 6 pm bus?','Relakah Anda kehilangan bus pukul 18.00?'],
      context:['A college can change its evening bus schedule. You’re Anu, a student who works part-time after class.','Kampus bisa mengubah jadwal bus sore. Anda adalah Anu, mahasiswa yang bekerja setelah kuliah.'],
      speaker:'Anu',locale:'Manglish',code:'ml-Latn',
      quote:['8 manikku oru bus koodi venam. ','6 manikkulla bus maattaruthu.'],
      translation:[['We need another bus at 8 pm. ','Please keep the 6 pm bus.'],['Kami perlu bus tambahan pukul 20.00. ','Tolong pertahankan bus pukul 18.00.']],
      before:'Move the 6 pm bus to 8 pm.',after:'Keep the 6 pm bus and add a second bus at 8 pm.',
      gloss:['Pindahkan jadwal bus pukul 18.00 ke pukul 20.00.','Pertahankan bus pukul 18.00 dan tambahkan bus pukul 20.00.'],
      issue:['One extra trip became a replacement. Anu would lose the bus she takes to work.','Perjalanan tambahan berubah menjadi pengganti. Anu akan kehilangan bus yang biasa ia naiki ke tempat kerja.'],
      others:[['Joel','Moving the bus to 8 pm works for my lab schedule.','Memindahkan bus ke pukul 20.00 cocok dengan jadwal lab saya.','yes'],['Nila','I finish at 6. Please keep the current trip.','Saya selesai pukul 18.00. Tolong pertahankan jadwal sekarang.','no'],['Faris','How much would a second trip cost?','Berapa biaya perjalanan tambahan?','pending']],
      question:['Can the college cover a second trip without raising fares?','Bisakah kampus membiayai perjalanan tambahan tanpa menaikkan tarif?']
    },
    {
      name:['Market bags','Kantong pasar'],place:['Bali, Indonesia','Bali, Indonesia'],
      title:['Can the market ban plastic tomorrow?','Bisakah pasar melarang plastik besok?'],
      context:['A youth council is collecting ideas about waste. You’re Ayu, helping at your family’s food stall.','Dewan pemuda mengumpulkan gagasan tentang sampah. Anda adalah Ayu, yang membantu di warung keluarga.'],
      speaker:'Ayu',locale:'Bahasa Indonesia',code:'id',
      quote:['Saya setuju kantong plastik dilarang, ','asal pedagang kecil bisa membeli penggantinya.'],
      translation:[['I support a plastic bag ban, ','provided small vendors can afford alternatives.'],['Saya setuju kantong plastik dilarang, ','asal pedagang kecil bisa membeli penggantinya.']],
      before:'Ban plastic bags at the market tomorrow.',after:'Ban plastic bags once small vendors can afford alternatives.',
      gloss:['Larang kantong plastik di pasar mulai besok.','Larang kantong plastik setelah pedagang kecil mampu membeli penggantinya.'],
      issue:['The word “asal” sets a condition. A deadline of tomorrow gives vendors no such guarantee.','Kata “asal” menyatakan syarat. Tenggat besok tidak menjamin syarat itu terpenuhi.'],
      others:[['Made','Start the ban tomorrow. We already have baskets.','Mulai larangan besok. Kami sudah punya keranjang.','yes'],['Sari','I prefer a discount for bringing a bag.','Saya lebih suka diskon jika membawa tas sendiri.','separate'],['Raka','Who will pay for paper bags?','Siapa yang akan membayar kantong kertas?','pending']],
      question:['What price could a small stall afford per bag?','Berapa harga per kantong yang terjangkau bagi warung kecil?']
    },
    {
      name:['Voice notes','Pesan suara'],place:['Makassar, Indonesia','Makassar, Indonesia'],
      title:['Can the council publish your voice?','Bolehkah dewan menyebarkan suara Anda?'],
      context:['Young residents send voice notes about dark streets. You’re Nur, a student who wants safer streets and privacy.','Warga muda mengirim pesan suara tentang jalan gelap. Anda adalah Nur, pelajar yang menginginkan keamanan dan privasi.'],
      speaker:'Nur',locale:'Bahasa Indonesia',code:'id',
      quote:['Tolong sampaikan usulan saya ke dewan, ','tapi jangan unggah rekaman suara saya.'],
      translation:[['Please share my suggestion with the council, ','but don’t upload my voice recording.'],['Tolong sampaikan usulan saya ke dewan, ','tapi jangan unggah rekaman suara saya.']],
      before:'Publish everyone’s original voice notes on the council website.',after:'Send the council written suggestions without publishing any recordings.',
      gloss:['Unggah pesan suara asli semua peserta ke situs dewan.','Kirim usulan tertulis kepada dewan tanpa mengunggah rekaman apa pun.'],
      issue:['Permission to share an idea does not give permission to publish a voice. Nobody can grant that permission for another speaker.','Izin menyampaikan gagasan tidak mencakup izin mengunggah suara. Setiap orang harus memberikan izin sendiri.'],
      others:[['Rio','I want our recordings on the public site.','Saya ingin rekaman kami ada di situs publik.','yes'],['Lina','Please send text only. People recognise my voice.','Kirim teks saja. Orang bisa mengenali suara saya.','no'],['Dian','My street has no working lights.','Lampu di jalan saya mati semua.','pending']],
      question:['Who can read the written suggestions, and when will the recordings be deleted?','Siapa yang bisa membaca usulan tertulis dan kapan rekaman akan dihapus?']
    }
  ];
  function create(i){
    const item=cases[i],s=Core.empty();
    [[item.speaker,item.quote.join('')],...item.others].forEach(([name,text],index)=>{
      const id=index+1;
      s.people.push({id,name,admin:id===2});
      Core.apply(s,id,{type:'proposal',lang:index===0?item.code:'en',text});
    });
    Core.apply(s,2,{type:'claim',text:item.before,ids:[1,2,3,4]});
    item.others.forEach((row,j)=>{
      if(row[3]!=='pending')Core.apply(s,j+2,{type:'review',id:5,version:1,status:row[3]});
    });
    return s;
  }
  function act(s,i,action,note=''){
    const c=s.claims[0],v=Core.current(c);
    const base={id:c.id,version:c.versions.length};
    if(action==='revise'){
      if(!v.reviews[1]||base.version!==1)throw Error('Review this version first');
      Core.apply(s,2,{...base,type:'claim',ids:v.ids,text:cases[i].after});
    }else if(action==='withdraw')Core.apply(s,1,{...base,type:'withdraw'});
    else Core.apply(s,1,{...base,type:'review',status:action,note});
  }
  return {cases,create,act};
})();
