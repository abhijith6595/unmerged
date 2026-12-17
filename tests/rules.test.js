const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../web/core');
const review={type:'review',id:9,version:1,status:'no'};
const revise={type:'claim',id:9,version:1,ids:[1,2,3,4,5],text:'Only after alternatives are affordable.'};
const counts=s=>C.report(s).statements[0].counts;
test('never infer support or opposition from source text',()=>{
  assert.deepEqual(counts(C.seed()),{yes:1,conditional:1,no:0,separate:0,pending:3});
});
test('a change replaces a response and withdrawal restores pending',()=>{
  const s=C.seed();
  C.apply(s,1,review);C.apply(s,1,review);
  assert.equal(counts(s).no,1);assert.equal(counts(s).conditional,0);
  C.apply(s,1,{...review,type:'withdraw'});assert.equal(counts(s).pending,4);
});
test('only linked authors review, only facilitators revise',()=>{
  const s=C.seed();
  assert.throws(()=>C.apply(s,7,review));
  assert.throws(()=>C.apply(s,2,revise));
  assert.throws(()=>C.apply(s,1,{...review,status:'conditional',note:' '}));
  assert.throws(()=>C.apply(s,2,{...review,status:'pending'}));
});
test('revision clears all responses and stale edits are rejected',()=>{
  const s=C.seed();C.apply(s,1,revise);
  assert.equal(counts(s).pending,5);
  assert.throws(()=>C.apply(s,1,review));
  assert.throws(()=>C.apply(s,1,revise));
  const old=s.claims[0].versions[0];
  assert.equal(old.reviews[1].status,'conditional');
  C.apply(s,1,{...review,type:'withdraw'});
  assert.equal(old.reviews[1],undefined);
  assert.equal(old.reviews[2].status,'yes');
});
test('one person counts once even with duplicate and multiple proposals',()=>{
  const s=C.seed();C.apply(s,1,{type:'proposal',lang:'id',text:'isi ulang'});
  C.apply(s,1,{...revise,ids:[1,1,12]});
  assert.equal(counts(s).pending,1);
});
test('invalid references and executable URLs rejected',()=>{
  const s=C.seed();
  assert.throws(()=>C.apply(s,1,{...revise,ids:[900]}));
  assert.throws(()=>C.apply(s,1,{type:'proposal',lang:'en',text:'a',link:'javascript:alert(1)'}));
});
test('themes work across the two sample languages',()=>{
  assert.equal(C.topic('refill'),C.topic('isi ulang'));
  assert.equal(C.topic('plastic bags'),C.topic('kantong plastik'));
  assert.notEqual(C.topic('transport'),C.topic('kemasan'));
});
test('aggregate export excludes notes and participant records',()=>{
  const output=JSON.stringify(C.report(C.seed()));
  assert.doesNotMatch(output,/Ayu|small vendors|reviews|owner/);
});
test('coverage responds to new proposals and source removal',()=>{
  const s=C.seed();
  assert.deepEqual(C.uncovered(s),[]);
  C.apply(s,1,{type:'proposal',lang:'ml-Latn',text:'Oru bus koodi venam.'});
  assert.deepEqual(C.report(s).unlinkedSourceIds,[12]);
  C.apply(s,1,{...revise,ids:[2,3,4,5,12]});
  assert.deepEqual(C.report(s).unlinkedSourceIds,[1]);
});
test('a source can match multiple topics but never counts twice',()=>{
  const s=C.seed(),hits=C.matches('Collect plastic packaging at refill stations.');
  assert.deepEqual(hits,[0,1,2]);
  assert.deepEqual(C.matches('Tree planting'),[C.topics.length-1]);
  assert.equal(counts(s).yes,1);
});
test('phrase hints across languages respect word boundaries',()=>{
  assert.equal(C.cues('Only if affordable','hanya jika murah')[0].found,true);
  assert.equal(C.cues('jangan unggah','publish')[0].found,false);
  assert.equal(C.cues('oru bus koodi','add a bus')[0].found,true);
  assert.deepEqual(C.cues('proposal address',''),[]);
});
